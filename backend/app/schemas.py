from pydantic import BaseModel, Field
from typing import Literal

class FlowInput(BaseModel):
    duration: float = Field(ge=0, le=86400)
    protocol: Literal["TCP", "UDP", "ICMP"] = "TCP"
    src_bytes: float = Field(ge=0, le=1e9)
    dst_bytes: float = Field(ge=0, le=1e9)
    packets: int = Field(ge=0, le=1_000_000)
    failed_logins: int = Field(ge=0, le=100_000)
    connection_rate: float = Field(ge=0, le=1e7)
    unique_destinations: int = Field(ge=0, le=100_000)
