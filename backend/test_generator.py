from generator import generate_answer


question = "What is NimbusNote's mobile app called?"

retrieved_passages = [
    """
    NimbusNote offers three plans: Free, Pro, and Team.

    Free plan:
    - Up to 50 notebooks per workspace
    - 5 collaborators per workspace
    - No image attachments
    - 30-day note history

    Pro plan:
    - $6/month per workspace
    - Unlimited notebooks
    - 20 collaborators per workspace
    - Image attachments up to 20MB per note
    - Unlimited note history

    Team plan:
    - $10/month per seat
    - Everything in Pro
    - Unlimited collaborators
    """,
    """
    You can upgrade or downgrade at any time from the workspace settings page.
    """,
    """
    Upgrades take effect immediately.
    """
]

answer = generate_answer(question, retrieved_passages)

print("\nANSWER")
print("=" * 60)
print(answer)