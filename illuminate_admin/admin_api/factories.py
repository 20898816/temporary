from sys import stdout
from click import style
import factory
from django.contrib.auth.models import User
from faker import Faker
from datetime import datetime, timedelta

fake = Faker() #fake names, addresses, emails, data etc.

#ctrl + / to uncomment selected block
#TEMPLATE
#class TemplateFactory(factory.django.DjangoModelFactory):
    #class Meta:
        #model = DesiredModelClass
    
    #incrementingField = factory.Sequence(lambda n: f"user{n}") <--Generates unique values by incrementing counter n
    #fakeField = factory.Faker("email/name/datetime") <-- uses Faker to generate fake name, email or date_time
    #deriveField = factory.LazyAttribute(lambda onj: f"{obj.username}@example.com) <-- generate value based on other fields in this instance
    #oncreateField = factory.LazyFunction(timezone.now) <-- sets the field not upon being called but being created
    #childField = factory.RelatedFactory(ProfileFactory, "user") <-- makes user field, then makes profile, since user must exist first
    #sameField = factory.SelfAttribute("username") <-- field sameField becaomes username. used when making fake username and subsequent email
    

#USED IN: management/commands/seed_users.py
class UserFactory(factory.django.DjangoModelFactory):
    class Meta:
        model = User #django default user model - change if overridden with custom user

    #some factory methods require lambda function as arguments
    id = factory.Sequence(lambda n: n + 1) #get next id after n
    username = factory.LazyAttribute(lambda _: fake.user_name()) #uses faker - no lambda argument as fake name has no dependency
    password = factory.PostGenerationMethodCall('set_password', 'illuminate1test1password') #call user.set_password(illuminate1test1password) AFTER user is created
    date_joined = factory.LazyFunction(datetime.now) 
    stdout.write(style.SUCCESS(f" Created user {username} with id {id}"))






