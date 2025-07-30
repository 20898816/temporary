from django.core.management.base import BaseCommand
from admin_api import UserFactory

class Command(BaseCommand):
    help = "Seeds database with fake admin user accounts"

    def add_arguments(self, parser):
        parser.add_argument(
            "-n", "--number", default=5, type=int, #-n is just a "short", cosmetic version of "--number"
            help="Number of fake damin users to create (default: 5)"
        )

    def handle(self, *args, **options):
        n = options["number"] #**options denotes number of users created
        for _ in range(n):
            UserFactory()
        
        self.stdout.write(self.style.SUCCESS(f" Created {n} users"))  #green success colouring
        