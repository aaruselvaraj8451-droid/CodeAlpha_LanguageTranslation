
from flask import Flask, request, jsonify, send_from_directory
import requests

app = Flask(__name__)

@app.route("/")
def home():
    return send_from_directory(".", "index.html")

@app.route("/style.css")
def css():
    return send_from_directory(".", "style.css")

@app.route("/script.js")
def javascript():
    return send_from_directory(".", "script.js")

@app.route("/translate", methods=["POST"])
def translate():
    try:
        data = request.get_json()

        text = data.get("text", "").strip()
        source = data.get("source", "")
        target = data.get("target", "")

        if not text:
            return jsonify({"error": "Please enter text"}), 400

        if source == target:
            return jsonify({"error": "Choose different languages"}), 400

        url = "https://api.mymemory.translated.net/get"

        response = requests.get(
            url,
            params={
                "q": text,
                "langpair": f"{source}|{target}"
            },
            timeout=20
        )

        response.raise_for_status()
        result = response.json()

        translated_text = result["responseData"]["translatedText"]

        if result.get("responseStatus") != 200:
            return jsonify({"error": result.get("responseDetails", "Translation failed")}), 502

        return jsonify({"translated_text": translated_text})

    except requests.RequestException:
        return jsonify({"error": "Translation service unavailable. Please try again."}), 503

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True)
