from flask import Flask, request, Response
from flask_cors import CORS

import requests

app = Flask(__name__)
CORS(app)

host = "192.168.1.100"
port = 5000
debug = False

@app.route("/get", methods=["POST"])
def request_handler_for_get() -> Response:
    url = request.json["url"]
    res = requests.get(url)
    headers = res.headers

    headers = {
        "Content-Type": headers["Content-Type"],
    }

    return Response(res.content, mimetype=headers["Content-Type"], headers=headers)


# me = {
# 'Server': 'nginx',
# 'Date': 'Sat, 19 Nov 2022 19:37:49 GMT',
# 'Content-Type': 'image/png',
# 'Transfer-Encoding': 'chunked',
# 'Connection': 'keep-alive',
# 'Vary': 'Accept-Encoding',
# 'Last-Modified': 'Sun, 26 Jun 2022 18:31:08 GMT',
# 'x-rgw-object-type': 'Normal',
# 'ETag': 'W/"28c6a3705a900025308ed99e461bd14c"',
# 'x-amz-meta-s3cmd-attrs': 'atime:1653657207/ctime:1653657110/gid:1000/gname:meezaan/md5:28c6a3705a900025308ed99e461bd14c/mode:33188/mtime:1249941404/uid:1000/uname:meezaan', 'Cache-Control': 'public, max-age=2628000',
# 'Expires': 'access plus 30 days',
# 'X-Amz-Storage-Class': 'STANDARD',
# 'x-amz-request-id': 'tx000004d41b084725229a4-006378d2b7-49423c8-default',
# 'X-Proxy-Cache': 'HIT',
# 'X-CDN-PoP': 'London',
# 'X-CDN-Provider': 'Islamic Network powered by Mamluk',
# 'Content-Encoding': 'gzip'
# }

if __name__ == "__main__":
    app.run(host=host, port=port, debug=debug)