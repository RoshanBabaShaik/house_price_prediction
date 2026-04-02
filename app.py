from flask import Flask, render_template, jsonify
import os
from model import predict_price

app = Flask(__name__)

@app.route('/')
def index():
    # List available CSVs for the dropdown
    files = os.listdir('uplaods')
    return render_template('index.html', files=files)

@app.route('/predict/<filename>')
def predict(filename):
    try:
        prediction = predict_price(filename)
        return jsonify({'success': True, 'prediction': prediction})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)})

if __name__ == '__main__':
    app.run(debug=True)