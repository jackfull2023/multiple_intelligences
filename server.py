import http.server
import socketserver
import sys

PORT = 8080

class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
        super().end_headers()

def main():
    try:
        with socketserver.TCPServer(("", PORT), Handler) as httpd:
            print("=" * 60)
            print(f"[Server] 儿童多元智能测评本地服务器启动成功！")
            print(f"[Web] 请在浏览器中打开: http://localhost:{PORT}")
            print("=" * 60)
            httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n[*] 服务器已关闭。")
        sys.exit(0)
    except Exception as e:
        print(f"[!] 启动服务器失败: {e}")

if __name__ == "__main__":
    main()
