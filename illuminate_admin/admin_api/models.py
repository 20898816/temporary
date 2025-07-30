from django.db import models
from django.contrib.auth.models import User

#default Django user model includes relevant fields:
    #id (stored in session middleware if authenticated)
    #username
    #password (auto-hashed)
    #email
    #first_name
    #last_name
    #is_active
    #is_staff (can access Django-admin)
    #is_superuser
    #last_login
    #date_joined

# SESSION STORED BY DEFAULT IN "django.contrib.sessions"
# EXTEND USER WITH: class IllumminateAdmin(AbstractUser): 

# Register your models here.