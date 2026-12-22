
import math

NUMERIC = [
    "duration",
    "src_bytes",
    "dst_bytes",
    "packets",
    "failed_logins",
    "connection_rate",
    "unique_destinations",
]

CATEGORICAL = ["protocol"]
FEATURES = NUMERIC + CATEGORICAL


def build_model():
    """
    Lightweight cybersecurity anomaly detection engine.
    Uses Python only; no NumPy, Pandas or Scikit-learn DLLs.
    """

    return {
        "name": "SENTINEL AI",
        "version": "2.0",
        "mode": "rule-based-demo",
        "status": "ready",
    }


def analyze_flow(model, record):
    """
    Analyze supplied network-flow features.
    Risk score is a demo indicator, not a probability.
    """

    risk = 0
    reasons = []

    # Failed login detection
    failed_logins = int(record["failed_logins"])

    if failed_logins >= 10:
        risk += 40
        reasons.append("Critical number of failed login attempts")
    elif failed_logins >= 5:
        risk += 30
        reasons.append("High number of failed login attempts")
    elif failed_logins >= 3:
        risk += 20
        reasons.append("Elevated failed-login count")

    # Connection-rate detection
    connection_rate = float(record["connection_rate"])

    if connection_rate >= 50:
        risk += 35
        reasons.append("Extremely high connection rate")
    elif connection_rate >= 25:
        risk += 25
        reasons.append("High connection rate")
    elif connection_rate >= 15:
        risk += 15
        reasons.append("Unusual connection rate")

    # Destination-host detection
    destinations = int(record["unique_destinations"])

    if destinations >= 15:
        risk += 25
        reasons.append("Extremely high number of destination hosts")
    elif destinations >= 8:
        risk += 20
        reasons.append("Unusually many destination hosts")

    # Data-transfer detection
    src_bytes = float(record["src_bytes"])
    dst_bytes = float(record["dst_bytes"])

    if src_bytes > 500000 or dst_bytes > 500000:
        risk += 25
        reasons.append("Extremely large data-transfer volume")
    elif src_bytes > 100000 or dst_bytes > 150000:
        risk += 15
        reasons.append("Large data-transfer volume")

    # Packet-volume detection
    packets = int(record["packets"])

    if packets > 500:
        risk += 20
        reasons.append("Extremely high packet volume")
    elif packets > 200:
        risk += 10
        reasons.append("Unusually high packet volume")

    # Duration checks
    duration = float(record["duration"])

    if duration > 180:
        risk += 10
        reasons.append("Unusually long network connection")

    # Protocol validation
    protocol = str(record["protocol"]).upper()

    if protocol not in ["TCP", "UDP", "ICMP"]:
        risk += 20
        reasons.append("Unrecognized network protocol")

    # Keep risk score between 0 and 100
    risk = min(max(risk, 0), 100)

    # Demo classification
    anomaly = risk >= 50

    if not reasons:
        reasons.append("No strong indicator in the supplied features")

    if risk >= 80:
        severity = "Critical"
    elif risk >= 60:
        severity = "High"
    elif risk >= 35:
        severity = "Medium"
    else:
        severity = "Low"

    return {
        "status": "Anomaly" if anomaly else "Normal",
        "severity": severity,
        "risk_score": risk,
        "model_score": round(risk / 100, 4),
        "reasons": reasons,
        "disclaimer": (
            "Rule-based demo indicator only; "
            "not proof of an attack."
        ),
    }
