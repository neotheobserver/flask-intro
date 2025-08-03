from flask import Flask, render_template, jsonify
import psycopg2

app = Flask(__name__)

@app.route('/hello')
def index():
    return "<h1 style='color:red' >Hello World </h1>"

@app.route('/')
def home():
    return render_template("home.html")

@app.route('/db')
def db():
    DB_CONFIG = {
    'dbname': 'postgres',
    'user': 'postgres',
    'password': 'postgres',
    'host': 'localhost',
    'port': '5432'
}
    connection = psycopg2.connect(**DB_CONFIG)
    cursor = connection.cursor()
    cursor.execute("SELECT id, name, danceability, energy, tempo FROM track_metadata LIMIT 10")
    tracks = cursor.fetchall()
    cursor.close()
    connection.close()
    return render_template('db.html', tracks=tracks)

@app.route('/api/tracks')
def get_artists_data():
    DB_CONFIG = {
    'dbname': 'postgres',
    'user': 'postgres',
    'password': 'postgres',
    'host': 'localhost',
    'port': '5432'
}
    connection = psycopg2.connect(**DB_CONFIG)
    cursor = connection.cursor()
    cursor.execute("SELECT id, name, danceability, energy, tempo FROM track_metadata order by danceability DESC LIMIT 100")
    tracks = cursor.fetchall()
    cursor.close()
    connection.close()
    # Return JSON for Chart.js
    return jsonify([
        {'id': row[0], 'name': row[1], 'danceability': row[2], 'energy': row[3], 'tempo': row[4]}
        for row in tracks
    ])


if __name__ == '__main__':
    app.run(debug=True)