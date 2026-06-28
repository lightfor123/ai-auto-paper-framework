# Heterogeneity plot template

library(ggplot2)

# Required columns:
# group, estimate, conf_low, conf_high

plot_heterogeneity_facet <- function(data, group = "group", estimate = "estimate",
                                     conf_low = "conf_low", conf_high = "conf_high",
                                     facet = NULL, title = NULL) {
  p <- ggplot(data, aes(x = .data[[group]], y = .data[[estimate]])) +
    geom_hline(yintercept = 0, linetype = "dashed", color = "grey50") +
    geom_errorbar(aes(ymin = .data[[conf_low]], ymax = .data[[conf_high]]), width = 0.15) +
    geom_point(size = 2.4, color = "#2c7fb8") +
    theme_minimal(base_size = 12) +
    labs(title = title, x = group, y = "Estimate")

  if (!is.null(facet)) {
    p <- p + facet_wrap(as.formula(paste("~", facet)))
  }

  p
}

