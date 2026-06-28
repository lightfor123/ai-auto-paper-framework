"""SHAP-style summary scatter template for feature importance style outputs."""

import matplotlib.pyplot as plt


def plot_shap_summary_like(df, feature="feature", importance="importance", title=None):
    ordered = df.sort_values(importance)
    fig, ax = plt.subplots(figsize=(7, 5))
    ax.scatter(ordered[importance], ordered[feature], alpha=0.75, color="#2c7fb8")
    ax.set_title(title or "")
    ax.set_xlabel("Importance")
    ax.set_ylabel("")
    return fig, ax

