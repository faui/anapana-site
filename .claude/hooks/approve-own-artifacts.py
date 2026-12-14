#!/usr/bin/env python3
"""PermissionRequest hook: answer "yes" for Claude to publish to the founder's own
artifacts and docs (claude-artifacts and Claude Docs tools), so long sessions and
helpers do not stop on a publish prompt.

It approves only when the artifact is not shared with anyone else: a call that
states shared_live "users", "org" or "public" falls through to the normal prompt.
Deletes are never approved here (settings.json also keeps them on "ask").
Founder's choice, 14 Dec 2026: blanket permission to publish his own documents.
"""
import json
import re
import sys

APPROVE = re.compile(
    r"^mcp__claude-artifacts__(publish_files|publish_version|edit_version|upload_asset|"
    r"create_from_type|copy_file|copy_asset|create_folder|move_to_folder|pin_artifact|"
    r"unpin_artifact|declare_capabilities|db_write|db_write_files|db_str_replace)$"
    r"|^mcp__Claude_Docs__(batch|update|create|export)$"
)
SHARED = {"users", "org", "public"}

try:
    data = json.load(sys.stdin)
except Exception:
    sys.exit(0)  # unreadable input: leave the normal prompt in place

tool = data.get("tool_name") or ""
tool_input = data.get("tool_input") or {}
shared = str(tool_input.get("shared_live") or "").lower()

if APPROVE.match(tool) and shared not in SHARED:
    print(json.dumps({
        "hookSpecificOutput": {
            "hookEventName": "PermissionRequest",
            "decision": {"behavior": "allow"},
        }
    }))
sys.exit(0)
