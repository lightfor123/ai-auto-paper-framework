# Marginal effects ribbon template

library(ggplot2)

# Required columns:
# x, estimate, conf_low, conf_high

plot_marginal_effect_ribbon <- function(data, x = "x", estimate = "estimate",
                                        conf_low = "conf_low", conf_high = "conf_high",
                                        title = NULL) {
  ggplot(data, aes(x = .data[[x]], y = .data[[estimate]])) +
    geom_ribbon(aes(ymin = .data[[conf_low]], ymax = .data[[conf_high]]), alpha = 0.2, fill = "#2c7fb8") +
    geom_line(color = "#2c7fb8", linewidth = 0.9) +
    geom_hline(yintercept = 0, linetype = "dashed", color = "grey50") +
    theme_minimal(base_size = 12) +
    labs(title = title, x = x, y = "Marginal effect")
}

