from datetime import datetime, timedelta, timezone
import random

def dashboard_payload():
    rng = random.Random(19)
    now = datetime.now(timezone.utc)
    timeline = [{
        "time": (now - timedelta(hours=11-i)).strftime("%H:00"),
        "normal": rng.randint(70, 145),
        "anomalies": rng.randint(2, 18),
    } for i in range(12)]
    alerts = [
        {"id":"EVT-2048","title":"Repeated authentication failures","source":"10.24.8.16","severity":"Critical","status":"Investigating","time":"2 min ago"},
        {"id":"EVT-2047","title":"Unusual outbound traffic volume","source":"10.24.5.91","severity":"High","status":"Open","time":"8 min ago"},
        {"id":"EVT-2046","title":"New destination pattern observed","source":"10.24.2.44","severity":"Medium","status":"Review","time":"17 min ago"},
        {"id":"EVT-2045","title":"Protocol distribution deviation","source":"10.24.7.20","severity":"Low","status":"Resolved","time":"31 min ago"},
    ]
    return {
        "metrics":{"events_analyzed":24891,"threats_detected":137,"active_alerts":12,"protected_assets":48},
        "timeline":timeline,
        "alerts":alerts,
        "source":"Simulated dashboard data for demonstration",
    }
