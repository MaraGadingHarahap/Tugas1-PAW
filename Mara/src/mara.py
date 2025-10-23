import datetime
import time

def riwayat_login(n):
    for i in range(1, n + 1):
        username = f"user{i:02d}" 
        timestamp = datetime.datetime.now()
        yield username, timestamp
        time.sleep(1)

JUMLAH_ENTRI = 3 

for user, ts in riwayat_login(JUMLAH_ENTRI):
    timestamp_terformat = ts.strftime('%Y-%m-%d %H:%M:%S')
    print(f"Login: {user} pada {timestamp_terformat}")