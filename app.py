from flask import Flask, render_template, jsonify, request, redirect, url_for
import time
from models import db, Product, User, Order, Setting

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///shop.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.secret_key = 'supersecretkey' # Change for production

db.init_app(app)

def seed_data():
    if Product.query.first() is None:
        initial_products = [
            {"name": "Flower Pot", "emoji": "🌸", "price": 15.99, "old_price": 18.99, "discount": 10, "description": "Elegant ceramic flower pot."},
            {"name": "Tulip Basket", "emoji": "🌷", "price": 15.99, "old_price": 18.99, "discount": 15, "description": "Beautiful hand-woven basket with tulips."},
            {"name": "Red Rose Vase", "emoji": "🌹", "price": 15.99, "old_price": 16.99, "discount": 5, "description": "Classic red roses in a vase."},
            {"name": "Sunflower Pack", "emoji": "🌻", "price": 12.99, "old_price": 15.99, "discount": 18, "description": "Brighten up your day with sunflowers."},
            {"name": "White Lily", "emoji": "🪷", "price": 14.99, "old_price": 18.99, "discount": 20, "description": "Pure and serene white lilies."},
            {"name": "Garden Mix", "emoji": "💐", "price": 15.99, "old_price": 16.99, "discount": 5, "description": "Vibrant mix of seasonal flowers."}
        ]
        import uuid
        for p_data in initial_products:
            new_product = Product(
                id=str(uuid.uuid4())[:8], # Short ID
                name=p_data['name'],
                emoji=p_data['emoji'],
                price=p_data['price'],
                old_price=p_data['old_price'],
                discount=p_data['discount'],
                description=p_data['description']
            )
            db.session.add(new_product)
        db.session.commit()
        print("Database seeded!")

with app.app_context():
    db.create_all()
    seed_data()

@app.route('/')
def home():
    products = Product.query.filter_by(status='active').all()
    products_json = [p.to_dict() for p in products]
    return render_template('index.html', products=products, products_json=products_json)

@app.route('/product/<product_id>')
def product_details(product_id):
    product = Product.query.get_or_404(product_id)
    return render_template('productdetails.html', product=product)

# API Endpoints for Admin Panel

@app.route('/api/all-data', methods=['GET'])
def get_all_data():
    products = [p.to_dict() for p in Product.query.all()]
    orders = []
    for o in Order.query.all():
        import json
        try:
            order_data = json.loads(o.data)
            # Ensure ID and status match DB (source of truth)
            order_data['id'] = o.id
            order_data['status'] = o.status
            orders.append(order_data)
        except:
            pass
            
    settings = {}
    for s in Setting.query.all():
        import json
        try:
            settings[s.key] = json.loads(s.value)
        except:
            pass
    
    # Construct the huge DB object expected by adminpanel
    db_data = {
        'products': products,
        'orders': orders,
        'settings': settings
    }
    return jsonify(db_data)

@app.route('/api/product', methods=['POST'])
def save_product():
    import json
    data = request.json
    p = Product.query.get(data['id'])
    if not p:
        p = Product(id=data['id'])
    
    p.name = data['name']
    p.emoji = data.get('emoji')
    p.price = float(data['price'])
    p.old_price = float(data.get('old') or 0)
    p.discount = data.get('discount')
    p.description = data.get('desc') # mapped from 'desc' in admin to 'description' in model
    p.status = data.get('status', 'active')
    
    db.session.add(p)
    db.session.commit()
    return jsonify({'success': True})

@app.route('/api/product/<id>', methods=['DELETE'])
def delete_product(id):
    p = Product.query.get(id)
    if p:
        db.session.delete(p)
        db.session.commit()
    return jsonify({'success': True})

@app.route('/api/settings', methods=['POST'])
def save_settings():
    import json
    data = request.json
    # data is the whole settings object
    # flatten or store as keys?
    # Admin sends: { waAdmin: '...', currency: '...', merchants: {...} }
    # We can store each top-level key as a Setting row.
    
    for key, val in data.items():
        s = Setting.query.get(key)
        if not s:
            s = Setting(key=key)
        s.value = json.dumps(val)
        db.session.add(s)
    db.session.commit()
    return jsonify({'success': True})

@app.route('/api/order', methods=['POST'])
def save_order():
    import json
    data = request.json
    # data is the order object from admin
    o = Order.query.get(data['id'])
    if not o:
        o = Order(id=data['id'], created_at=int(time.time()*1000)) # Default created_at
    
    o.status = data.get('status', 'Pending')
    if 'when' in data:
        o.created_at = data['when']
        
    o.data = json.dumps(data)
    db.session.add(o)
    db.session.commit()
    return jsonify({'success': True})

@app.route('/api/order/<id>', methods=['DELETE'])
def delete_order(id):
    o = Order.query.get(id)
    if o:
        db.session.delete(o)
        db.session.commit()
    return jsonify({'success': True})


@app.route('/login')
def login():
    return render_template('login-index.html')

@app.route('/cart')
def cart():
    return render_template('cart.html')

@app.route('/checkout')
def checkout():
    return render_template('cheackout+payment.html') # Keeping original filename

@app.route('/admin')
def admin():
    return render_template('adminpanel.html')

@app.route('/profile')
def profile():
    return render_template('userprofile.html')

if __name__ == '__main__':
    app.run(debug=True)
