# Coefficient plot template

library(ggplot2)

# Required columns:
# term, estimate, conf_low, conf_high

plot_coefficient <- function(data, term = "term", estimate = "estimate",
                             conf_low = "conf_low", conf_high = "conf_high",
                             title = NULL) {
  ggplot(data, aes(x = .data[[estimate]], y = reorder(.data[[term]], .data[[estimate]]))) +
    geom_vline(xintercept = 0, linetype = "dashed", color = "grey50") +
    geom_errorbarh(aes(xmin = .data[[conf_low]], xmax = .data[[conf_high]]), height = 0.15) +
    geom_point(size = 2.2, color = "#2c7fb8") +
    theme_minimal(base_size = 12) +
    labs(title = title, x = "Estimate", y = NULL)
}

