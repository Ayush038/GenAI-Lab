def get_model_comparison():
    return {
        "open_source": {
            "cost": "Free (infrastructure cost only)",
            "latency": "Hardware-dependent",
            "privacy": "Full data ownership",
            "customization": "High (LoRA, fine-tuning)",
            "deployment": "Self-hosted / on-prem",
            "control": "Full control",
            "vendor_lock_in": "None",
            "best_for": [
                "Enterprises",
                "Privacy-sensitive applications",
                "Research & experimentation",
                "Long-term cost optimization"
            ]
        },
        "closed_source": {
            "cost": "Pay per token / usage-based",
            "latency": "Low and consistent",
            "privacy": "Data leaves your system",
            "customization": "Limited",
            "deployment": "Cloud-only",
            "control": "Limited",
            "vendor_lock_in": "High",
            "best_for": [
                "Rapid prototyping",
                "Startups",
                "Low-infra teams",
                "Short time-to-market"
            ]
        }
    }
