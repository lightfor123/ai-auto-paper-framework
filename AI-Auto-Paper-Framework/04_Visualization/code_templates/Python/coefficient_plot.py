"""Coefficient plot template."""

import matplotlib.pyplot as plt


def plot_coefficient(df, term="term", estimate="estimate", conf_low="conf_low", conf_high="conf_high", title=None):
    ordered = df.sort_values(estimate)
    fig, ax = plt.subplots(figsize=(7, 5))
    ax.axvline(0, linestyle="--", color="grey", linewidth=1)
    ax.errorbar(
        ordered[estimate],
        ordered[term],
        xerr=[ordered[estimate] - ordered[conf_low], ordered[conf_high] - ordered[estimate]],
        fmt="o",
        color="#2c7fb8",
    )
    ax.set_title(title or "")
    ax.set_xlabel("Estimate")
    ax.set_ylabel("")
    return fig, ax

