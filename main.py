#!/usr/bin/env python3
"""
PDF Editor - ローカルサーバー起動スクリプト
使い方: python main.py
"""

import os
import sys
import webbrowser
import http.server
import socketserver
from pathlib import Path

PORT = 8080
DIST_DIR = Path(__file__).parent / "dist"

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(DIST_DIR), **kwargs)

    def end_headers(self):
        # CORSヘッダーを追加
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        super().end_headers()

def main():
    # distディレクトリが存在するか確認
    if not DIST_DIR.exists():
        print("エラー: distフォルダが見つかりません。")
        print("先に 'npm run build' を実行してください。")
        sys.exit(1)

    print("=" * 60)
    print("PDF Editor - ローカルサーバー起動")
    print("=" * 60)
    print(f"サーバーポート: {PORT}")
    print(f"配信ディレクトリ: {DIST_DIR}")
    print()

    # サーバーを起動
    try:
        with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
            url = f"http://localhost:{PORT}"
            print(f"✓ サーバーが起動しました")
            print(f"✓ ブラウザで開いています: {url}")
            print()
            print("終了するには Ctrl+C を押してください")
            print("=" * 60)

            # デフォルトブラウザで開く
            webbrowser.open(url)

            # サーバーを実行
            httpd.serve_forever()

    except KeyboardInterrupt:
        print("\n")
        print("サーバーを停止しました")
    except OSError as e:
        if e.errno == 10048:  # Windows: Address already in use
            print(f"\nエラー: ポート {PORT} は既に使用されています。")
            print("他のプログラムを終了するか、別のポートを使用してください。")
        else:
            print(f"\nエラー: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()
