from app.model import build_model
import joblib

if __name__ == "__main__":
    joblib.dump(build_model(), "sentinel_model.joblib")
    print("Saved demo model to sentinel_model.joblib")
