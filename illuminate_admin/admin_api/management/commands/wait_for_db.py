from django.core.management.base import BaseCommand
import time
from django.db import OperationalError
from django.db import connections

def wait_for_db(max_retries=30, delay=10):
   db_conn = connections['default']
   retries = 0
   while retries < max_retries:
      try:
         db_conn.ensure_connection()
         print('Database connected')
         return
      except OperationalError:
         retries += 1
         print(f'Database connection failed. Retrying ({retries}/{max_retries})...')
         time.sleep(delay)
   raise Exception('Could not connect to database after several retries')
      
class Command(BaseCommand):
   help = "Checks if DB connection is alive."

   def add_arguments(self, parser):
      parser.add_argument(
         "retrys", default=None, type=int, nargs='?',
         help="Defaults to 30 tries. Takes in a interger parameter for the number of times to retry."
      )
      parser.add_argument(
         "delays", default=None, type=float, nargs='?',
         help="Defaults to 10 seconds. Takes in an decimal as the seconds inbetween each retries."
      )
      parser.add_argument(
         "-r", "--retry", default=30, type=int,
         help="Defaults to 30 tries. Takes in a interger parameter for the number of times to retry."
      )
      parser.add_argument(
         "-d", "--delay", default=10, type=float,
         help="Defaults to 10 seconds. Takes in an decimal as the seconds inbetween each retries."
      )

   def handle(self, *args, **options):
      wait_for_db(
         options['retrys'] or options['retry'],
         options['delays'] or options['delay'] 
      )