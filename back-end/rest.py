from flask import Flask, jsonify, request
from flask_cors import CORS
from pathlib import Path
import random
import math
import requests
import json

database_path = Path("./database/data.json")

app = Flask(__name__)
CORS(app)


@app.route("/users/new-user", methods=["POST"])
def signup_user():
    new_user_data = request.get_json()
    username = new_user_data.get("username")
    email = new_user_data.get("email")
    password = new_user_data.get("password")
    if username and email and password:
        random_id = math.floor(random.random() * 1000000)
        new_created_user = {
            "id": random_id,
            "username": username,
            "email": email,
            "password": password,
        }
        exist_data = json.loads(database_path.read_text())
        exist_data[username] = new_created_user
        database_path.write_text(json.dumps(exist_data))
        return jsonify({"status": "successful", "message": "user sign up successfully"}), 201
    return jsonify({"status": "unsuccessful", "message": "invalid data inputs"}), 400


@app.route("/users/auth", methods=["GET"])
def login_user():
    username = request.args.get("username")
    if username:
        exist_data = json.loads(database_path.read_text())
        requested_user = exist_data.get(username)
        if requested_user:
            password = request.args.get("password")
            if password == requested_user.get("password"):
                return jsonify({"status": "successful", "message": "user login successfully"}), 200
            return jsonify({"status": "invalid_password", "message": "password is not valid"}), 400
        return jsonify({"status": "invalid_username", "message": "username doesn't exist"}), 400
    return jsonify({"status": "empty_username", "message": "invalid data inputs"}), 400


if __name__ == "__main__": app.run(debug=True)
