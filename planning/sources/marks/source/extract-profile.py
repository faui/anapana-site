"""Extract the Sinhagad skyline used by the mark explorations (writes ../sinhagad-profile.json).
Source: Mapzen/AWS Terrain Tiles (Terrarium encoding, SRTM-based), zoom 14 (about 9 m a pixel), the same open data
as public/terrain/sahyadri.png (which is baked at about 150 m a pixel, too coarse for a fort plateau about 800 m wide).
Method: orthographic silhouette seen from Pune (from bearing 30 degrees): for each point along the view plane, the
highest ground within 1 km either side of the line of sight through the summit; sampled every 10 m; gaussian 30 m.
Needs Python 3 with numpy and pillow, and network access to s3.amazonaws.com. Tiles are cached in .tiles/ here."""
import math, os, json, urllib.request
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); CACHE = os.path.join(HERE, '.tiles'); os.makedirs(CACHE, exist_ok=True)
Z = 14; n = 2 ** Z
LAT0, LON0 = 18.366, 73.755                    # Sinhagad fort (approximate centre)
SUMMIT = (-40, -60)                            # high point, metres east/north of LAT0/LON0 (found from the data)
lon2x = lambda lon: (lon + 180) / 360 * n
lat2y = lambda lat: (1 - math.log(math.tan(math.radians(lat)) + 1 / math.cos(math.radians(lat))) / math.pi) / 2 * n
W, E, S, N = 73.70, 73.81, 18.32, 18.41
xs = range(int(lon2x(W)), int(lon2x(E)) + 1); ys = range(int(lat2y(N)), int(lat2y(S)) + 1)
mos = np.zeros((len(ys) * 256, len(xs) * 256))
for i, x in enumerate(xs):
    for j, y in enumerate(ys):
        f = os.path.join(CACHE, f'{Z}-{x}-{y}.png')
        if not os.path.exists(f):
            urllib.request.urlretrieve(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{x}/{y}.png', f)
        a = np.array(Image.open(f).convert('RGB')).astype(float)
        mos[j*256:(j+1)*256, i*256:(i+1)*256] = a[:, :, 0] * 256 + a[:, :, 1] + a[:, :, 2] / 256 - 32768
gx0, gy0 = xs[0] * 256, ys[0] * 256
mlat = 110574.0; mlon = 111320.0 * math.cos(math.radians(LAT0))
def h(e, nn):  # bilinear height at metres east/north of LAT0/LON0
    gx = lon2x(LON0 + e / mlon) * 256 - gx0; gy = lat2y(LAT0 + nn / mlat) * 256 - gy0
    ax, ay = int(gx), int(gy); u, v = gx - ax, gy - ay
    return mos[ay, ax]*(1-u)*(1-v) + mos[ay, ax+1]*u*(1-v) + mos[ay+1, ax]*(1-u)*v + mos[ay+1, ax+1]*u*v
def silhouette(view_from=30, half=3000, depth=1000, step=10):
    a = math.radians(view_from); vx, vy = math.sin(a), math.cos(a)   # toward the viewer
    rx, ry = -vy, vx                                                  # the viewer's right
    X = np.arange(-half, half + 1, step)
    return X, np.array([max(h(SUMMIT[0] + x*rx + d*vx, SUMMIT[1] + x*ry + d*vy) for d in np.arange(-depth, depth + 1, step)) for x in X])
X, P = silhouette()
k = np.exp(-0.5 * (np.arange(-9, 10) * 10 / 30) ** 2); k /= k.sum()
Ps = np.convolve(np.pad(P, 9, mode='edge'), k, mode='valid')
json.dump({'note': 'Sinhagad seen from Pune (view from bearing 30 deg, NNE), orthographic silhouette: max height within +-1000 m of the line of sight through the summit. x = metres along the view plane (viewer right = WNW positive), z = metres above sea level. Source: Mapzen/AWS Terrain Tiles (Terrarium, SRTM-based), zoom 14, sampled every 10 m, gaussian smoothing 30 m.',
           'summit': {'lat': 18.3655, 'lon': 73.7546}, 'x': X.tolist(), 'z_raw': [round(v, 1) for v in P], 'z': [round(v, 1) for v in Ps]},
          open(os.path.join(HERE, '..', 'sinhagad-profile.json'), 'w'))
print('summit', round(P.max()), 'm; lowest', round(P.min()), 'm')
