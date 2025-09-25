import firebase_admin
from firebase_admin import credentials, firestore, auth
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

class FirebaseService:
    def __init__(self):
        self.db = None
        self.initialize_firebase()
    
    def initialize_firebase(self):
        """Initialize Firebase Admin SDK"""
        try:
            # Check if Firebase is already initialized
            if not firebase_admin._apps:
                service_account_path = os.getenv('FIREBASE_SERVICE_ACCOUNT_PATH')
                
                if service_account_path and os.path.exists(service_account_path):
                    # Initialize with service account key file
                    cred = credentials.Certificate(service_account_path)
                    firebase_admin.initialize_app(cred)
                else:
                    # Initialize with default credentials (for production)
                    firebase_admin.initialize_app()
                
                self.db = firestore.client()
                print("Firebase initialized successfully")
            else:
                self.db = firestore.client()
                print("Firebase already initialized")
        except Exception as e:
            print(f"Error initializing Firebase: {str(e)}")
            raise e
    
    def get_all_users(self):
        """Fetch all users from Firebase Authentication"""
        try:
            users = []
            page = auth.list_users()
            
            while page:
                for user in page.users:
                    user_data = {
                        'uid': user.uid,
                        'email': user.email,
                        'display_name': user.display_name,
                        'phone_number': user.phone_number,
                        'photo_url': user.photo_url,
                        'email_verified': user.email_verified,
                        'disabled': user.disabled,
                        'creation_time': user.user_metadata.creation_timestamp,
                        'last_sign_in': user.user_metadata.last_sign_in_timestamp,
                        'provider_data': [
                            {
                                'provider_id': provider.provider_id,
                                'uid': provider.uid,
                                'email': provider.email
                            } for provider in user.provider_data
                        ]
                    }
                    users.append(user_data)
                
                # Get next page if it exists
                page = page.get_next_page() if page.has_next_page else None
            
            return users
        except Exception as e:
            print(f"Error fetching users: {str(e)}")
            return []
    
    def get_user_by_uid(self, uid):
        """Fetch a specific user by UID"""
        try:
            user = auth.get_user(uid)
            return {
                'uid': user.uid,
                'email': user.email,
                'display_name': user.display_name,
                'phone_number': user.phone_number,
                'photo_url': user.photo_url,
                'email_verified': user.email_verified,
                'disabled': user.disabled,
                'creation_time': user.user_metadata.creation_timestamp,
                'last_sign_in': user.user_metadata.last_sign_in_timestamp,
                'provider_data': [
                    {
                        'provider_id': provider.provider_id,
                        'uid': provider.uid,
                        'email': provider.email
                    } for provider in user.provider_data
                ]
            }
        except Exception as e:
            print(f"Error fetching user {uid}: {str(e)}")
            return None
    
    def get_user_documents(self, collection_name='users'):
        """Fetch user documents from Firestore"""
        try:
            if not self.db:
                return []
            
            users_ref = self.db.collection(collection_name)
            docs = users_ref.stream()
            
            users = []
            for doc in docs:
                user_data = doc.to_dict()
                user_data['id'] = doc.id
                users.append(user_data)
            
            return users
        except Exception as e:
            print(f"Error fetching user documents: {str(e)}")
            return []
    
    def get_user_stats(self):
        """Get user statistics"""
        try:
            users = self.get_all_users()
            total_users = len(users)
            verified_users = len([u for u in users if u.get('email_verified', False)])
            active_users = len([u for u in users if not u.get('disabled', False)])
            
            # Get users created in the last 30 days
            import time
            thirty_days_ago = (time.time() - (30 * 24 * 60 * 60)) * 1000  # Convert to milliseconds
            recent_users = len([u for u in users if u.get('creation_time', 0) > thirty_days_ago])
            
            return {
                'total_users': total_users,
                'verified_users': verified_users,
                'active_users': active_users,
                'recent_users': recent_users,
                'verification_rate': (verified_users / total_users * 100) if total_users > 0 else 0
            }
        except Exception as e:
            print(f"Error calculating user stats: {str(e)}")
            return {
                'total_users': 0,
                'verified_users': 0,
                'active_users': 0,
                'recent_users': 0,
                'verification_rate': 0
            }