from werkzeug.security import generate_password_hash
from app import app
from extensions import db
from models import Users

# Create my admin user to my database, other users not allowed to be admin, they will be is_admin false by default.


with app.app_context():
    email = input("Admin email: ")
    name = input("Admin name: ")
    password = input("Admin password: ")

    existing_user = Users.query.filter_by(user_email=email).first()

    if existing_user:
        print("This email is already registered.")
    else:
        admin = Users(
            user_name=name,
            user_email=email,
            password_hash=generate_password_hash(password),
            is_admin=True
        )

        db.session.add(admin)
        db.session.commit()

        print("Administrator account created successfully!")