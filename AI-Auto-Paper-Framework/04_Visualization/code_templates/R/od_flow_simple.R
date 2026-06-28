# Simple OD flow map template

library(ggplot2)

# Required columns:
# x_from, y_from, x_to, y_to
# Optional:
# weight

plot_od_flow_simple <- function(data, x_from = "x_from", y_from = "y_from",
                                x_to = "x_to", y_to = "y_to",
                                weight = NULL, title = NULL) {
  p <- ggplot(data) +
    geom_segment(
      aes(
        x = .data[[x_from]],
        y = .data[[y_from]],
        xend = .data[[x_to]],
        yend = .data[[y_to]]
      ),
      alpha = 0.5,
      linewidth = if (is.null(weight)) 0.5 else NULL,
      color = "#3182bd"
    ) +
    theme_void(base_size = 12) +
    labs(title = title)

  if (!is.null(weight)) {
    p <- p + geom_segment(
      aes(
        x = .data[[x_from]],
        y = .data[[y_from]],
        xend = .data[[x_to]],
        yend = .data[[y_to]],
        linewidth = .data[[weight]]
      ),
      alpha = 0.45,
      color = "#3182bd"
    )
  }

  p
}

