#!/usr/bin/env python3
"""Read-only check of every open Roblox Studio window: place, saving switch, and the game's places."""
import json, subprocess, threading, time, urllib.request

BIN = '/Applications/RobloxStudio.app/Contents/MacOS/StudioMCP'
SAVE_TEST = ('local ok,e=pcall(function() return game:GetService("DataStoreService")'
             ':GetDataStore("setup_check"):GetAsync("x") end) return tostring(ok).." "..tostring(e)')


class Studio:
    """Small client for Studio's own MCP server."""
    def __init__(self, limit=90):
        self.p = subprocess.Popen([BIN], stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True)
        self.n = 0
        timer = threading.Timer(limit, self.p.kill)
        timer.daemon = True
        timer.start()
        self.req('initialize', {'protocolVersion': '2025-06-18', 'capabilities': {}, 'clientInfo': {'name': 'setup', 'version': '1'}})
        self.send({'jsonrpc': '2.0', 'method': 'notifications/initialized'})

    def send(self, msg):
        self.p.stdin.write(json.dumps(msg) + '\n')
        self.p.stdin.flush()

    def req(self, method, params):
        self.n += 1
        self.send({'jsonrpc': '2.0', 'id': self.n, 'method': method, 'params': params})
        for line in self.p.stdout:
            msg = json.loads(line)
            if msg.get('id') == self.n:
                return msg.get('result', msg)
        raise SystemExit('Studio did not answer')

    def call(self, tool, **args):
        r = self.req('tools/call', {'name': tool, 'arguments': args})
        return '\n'.join(c.get('text', '') for c in r.get('content', [])) or json.dumps(r)

    def studios(self):
        for _ in range(15):  # the link to Studio takes a few seconds
            found = json.loads(self.call('list_roblox_studios')).get('studios')
            if found:
                return found
            time.sleep(1)
        return []


if __name__ == '__main__':
    s, games = Studio(), set()
    windows = s.studios()
    if not windows:
        print('No Studio window found. Open Studio and turn on "Enable Studio as MCP server".')
    for w in windows:
        print(f"\nWindow: {w.get('name')} | place {w.get('placeId')} | game {w.get('universeId')} | {w.get('mode')}")
        if not w.get('placeId'):
            print('  Not saved to Roblox yet, or no place open.')
            continue
        games.add(w['universeId'])
        r = s.call('execute_luau', studio_id=w['id'], datamodel_type='Edit', code=SAVE_TEST).strip().strip('"')
        print('  Saving switch:', 'ON' if r.startswith('true') else 'OFF' if 'not allowed' in r or 'not enabled' in r else f'unknown: {r[:200]}')
    for g in games:
        data = json.load(urllib.request.urlopen(f'https://develop.roblox.com/v1/universes/{g}/places?limit=50', timeout=15))['data']
        print(f'\nGame {g} has {len(data)} place(s):')
        for p in data:
            print(f"  {p['id']}  {p['name']}")
