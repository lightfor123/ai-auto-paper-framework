# Event study plot template

library(ggplot2)

# Required columns:
# event_time, estimate, conf_low, conf_high

plot_event_study <- function(data, event_time = "event_time", estimate = "estimate",
                             conf_low = "conf_low", conf_high = "conf_high",
                             title = NULL) {
  ggplot(data, aes(x = .data[[event_time]], y = .data[[estimate]])) +
    geom_hline(yintercept = 0, linetype = "dashed", color = "grey50") +
    geom_vline(xintercept = 0, linetype = "dotted", color = "grey50") +
    geom_errorbar(aes(ymin = .data[[conf_low]], ymax = .data[[conf_high]]), width = 0.15) +
    geom_point(size = 2.1, color = "#d95f0e") +
    geom_line(color = "#d95f0e", alpha = 0.8) +
    theme_minimal(base_size = 12) +
    labs(title = title, x = "Event time", y = "Estimate")
}

