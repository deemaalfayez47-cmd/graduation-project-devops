import urllib.request
import sys
import time

URL = "http://localhost:8080"
MAX_RETRIES = 3

def check_app():
    print(f"🔎 Testing connection to SkillBridge at {URL}...")
    for i in range(1, MAX_RETRIES + 1):
        try:
            response = urllib.request.urlopen(URL, timeout=3)
            if response.getcode() == 200:
                print("✅ Success: SkillBridge is UP and responding!")
                return True
        except Exception as e:
            print(f"⚠️ Attempt {i}/{MAX_RETRIES} failed. (App might be offline)")
            time.sleep(2)
    
    print("❌ Error: SkillBridge is DOWN.")
    return False

if __name__ == "__main__":
    if not check_app():
        sys.exit(1)