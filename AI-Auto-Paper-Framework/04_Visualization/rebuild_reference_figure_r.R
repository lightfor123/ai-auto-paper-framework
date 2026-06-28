library(ggplot2)
library(dplyr)
library(tidyr)
library(patchwork)
library(scales)

set.seed(20260513)

wavelength <- seq(200, 1200, by = 20)

colors_main <- c(
  "White MNPs" = "#d13cff",
  "Red MNPs" = "#ff3b00",
  "Black MNPs" = "#5a5a5a",
  "Blue MNPs" = "#1976d2",
  "Yellow MNPs" = "#ffa040"
)

series_order <- c("White MNPs", "Red MNPs", "Black MNPs", "Blue MNPs", "Yellow MNPs")

smooth_noise <- function(n, amp = 0.02) {
  raw <- rnorm(n, 0, amp)
  stats::filter(raw, rep(1/3, 3), sides = 2) |> as.numeric() |> (\(x) ifelse(is.na(x), 0, x))()
}

clamp <- function(x, lo, hi) pmax(lo, pmin(hi, x))

make_top_data <- function() {
  w <- wavelength
  n <- length(w)

  dat_k <- bind_rows(
    tibble(series = "White MNPs",
           wavelength = w,
           value = clamp(0.38 - 0.00018 * (w - 250) - 0.33 / (1 + exp(-(w - 450) / 24)) + smooth_noise(n, 0.018), 0, 0.5),
           se = pmax(0.008, 0.04 - 0.00003 * (w - 200))),
    tibble(series = "Red MNPs",
           wavelength = w,
           value = clamp(0.21 + 0.02 * sin(w / 45) - 0.18 / (1 + exp(-(w - 1080) / 35)) + smooth_noise(n, 0.015), 0, 0.5),
           se = pmax(0.01, 0.03 - 0.000015 * (w - 200))),
    tibble(series = "Black MNPs",
           wavelength = w,
           value = clamp(0.39 - 0.00017 * (w - 200) + 0.015 * exp(-((w - 760)^2) / (2 * 130^2)) + smooth_noise(n, 0.012), 0, 0.5),
           se = pmax(0.01, 0.045 - 0.00003 * (w - 200))),
    tibble(series = "Blue MNPs",
           wavelength = w,
           value = clamp(0.20 + 0.05 * exp(-((w - 720)^2) / (2 * 220^2)) - 0.00016 * pmax(w - 900, 0) + smooth_noise(n, 0.016), 0, 0.5),
           se = pmax(0.01, 0.035 - 0.000015 * (w - 200))),
    tibble(series = "Yellow MNPs",
           wavelength = w,
           value = clamp(0.26 - 0.00006 * (w - 200) + 0.03 * exp(-((w - 560)^2) / (2 * 130^2)) - 0.22 / (1 + exp(-(w - 820) / 70)) + smooth_noise(n, 0.014), 0, 0.5),
           se = pmax(0.01, 0.04 - 0.00002 * (w - 200)))
  ) |> mutate(panel = "a", ylab = "imaginary")

  dat_n <- bind_rows(
    tibble(series = "White MNPs",
           wavelength = w,
           value = clamp(1.42 + 0.42 * exp(-((w - 430)^2) / (2 * 120^2)) + 0.20 / (1 + exp(-(w - 760) / 90)) + smooth_noise(n, 0.025), 1.0, 2.0),
           se = pmax(0.025, 0.08 - 0.00004 * (w - 200))),
    tibble(series = "Red MNPs",
           wavelength = w,
           value = clamp(1.40 + 0.00026 * (w - 200) + 0.03 * sin(w / 95) + smooth_noise(n, 0.03), 1.0, 2.0),
           se = pmax(0.03, 0.09 - 0.00003 * (w - 200))),
    tibble(series = "Black MNPs",
           wavelength = w,
           value = clamp(1.34 + 0.28 * (1 - exp(-(w - 200) / 280)) - 0.00008 * pmax(w - 850, 0) + smooth_noise(n, 0.02), 1.0, 2.0),
           se = pmax(0.025, 0.075 - 0.00003 * (w - 200))),
    tibble(series = "Blue MNPs",
           wavelength = w,
           value = clamp(1.20 + 0.00044 * (w - 200) - 0.12 * exp(-((w - 670)^2) / (2 * 70^2)) + smooth_noise(n, 0.024), 1.0, 2.0),
           se = pmax(0.025, 0.07 - 0.00002 * (w - 200))),
    tibble(series = "Yellow MNPs",
           wavelength = w,
           value = clamp(1.32 + 0.00038 * (w - 200) + 0.04 * sin(w / 130) + smooth_noise(n, 0.028), 1.0, 2.0),
           se = pmax(0.03, 0.085 - 0.00003 * (w - 200)))
  ) |> mutate(panel = "b", ylab = "real")

  bind_rows(dat_k, dat_n)
}

make_bottom_data <- function() {
  w <- wavelength
  groups <- c(
    "White NPs" = 24,
    "Blue NPs" = 18,
    "Red NPs" = 26,
    "Yellow NPs" = 16,
    "Black NPs" = 26
  )
  size_map <- tribble(
    ~size, ~sigma, ~col,
    100, 2, "#3bb7b8",
    250, 3, "#a6b97b",
    400, 4, "#ff9d63"
  )

  out <- list()
  idx <- 1
  for (g in names(groups)) {
    base <- groups[[g]]
    for (i in seq_len(nrow(size_map))) {
      s <- size_map$size[i]
      sg <- size_map$sigma[i]
      col <- size_map$col[i]
      decay <- if (s == 100) 0.0048 else if (s == 250) 0.0030 else 0.0023
      mac <- clamp((base * 0.35 + (420 - s) / 55) * exp(-decay * (w - 200)) +
                     1.2 * exp(-((w - 420)^2) / (2 * 90^2)) + smooth_noise(length(w), 0.35), 0, 30)
      mec <- clamp(mac * (1.42 + if (g == "White NPs" && s == 100) 0.18 else 0.10) +
                     0.9 * exp(-((w - 300)^2) / (2 * 80^2)), 0, 30)

      if (g == "White NPs" && s == 100) {
        mac <- clamp(mac - 7 / (1 + exp(-(w - 470) / 18)), 0, 30)
        mec <- clamp(mec - 12 / (1 + exp(-(w - 470) / 18)), 0, 30)
      }

      out[[idx]] <- tibble(group = g, wavelength = w, metric = "MAC", size = s, sigma = sg, color = col,
                           value = mac, se = pmax(0.22, mac * 0.11))
      idx <- idx + 1
      out[[idx]] <- tibble(group = g, wavelength = w, metric = "MEC", size = s, sigma = sg, color = col,
                           value = mec, se = pmax(0.28, mec * 0.10))
      idx <- idx + 1
    }
  }

  bind_rows(out)
}

make_mp_data <- function() {
  w <- wavelength
  bind_rows(
    tibble(series = "white", wavelength = w,
           mac = clamp(0.083 + 0.00001 * (w - 200) - 0.11 / (1 + exp(-(w - 600) / 18)) + 0.12 / (1 + exp(-(w - 760) / 22)), 0, 0.25),
           mec = clamp(0.186 + 0.00002 * (w - 200) - 0.22 / (1 + exp(-(w - 590) / 18)) + 0.24 / (1 + exp(-(w - 735) / 18)), 0, 0.25)),
    tibble(series = "blue", wavelength = w,
           mac = clamp(0.086 + 0.000008 * (w - 200), 0, 0.25),
           mec = clamp(0.186 + 0.00002 * (w - 200), 0, 0.25)),
    tibble(series = "red", wavelength = w,
           mac = clamp(0.084 + 0.00001 * (w - 200), 0, 0.25),
           mec = clamp(0.185 + 0.000021 * (w - 200), 0, 0.25)),
    tibble(series = "yellow", wavelength = w,
           mac = clamp(0.085 + 0.00001 * (w - 200) - 0.04 / (1 + exp(-(w - 980) / 25)), 0, 0.25),
           mec = clamp(0.186 + 0.000019 * (w - 200), 0, 0.25)),
    tibble(series = "black", wavelength = w,
           mac = clamp(0.084 + 0.00001 * (w - 200), 0, 0.25),
           mec = clamp(0.186 + 0.000018 * (w - 200), 0, 0.25))
  ) |> pivot_longer(c(mac, mec), names_to = "metric", values_to = "value")
}

top_data <- make_top_data()
bottom_data <- make_bottom_data()
mp_data <- make_mp_data()

top_data$series <- factor(top_data$series, levels = series_order)

theme_pub <- function(base_size = 12) {
  theme_classic(base_size = base_size, base_family = "Arial") +
    theme(
      axis.line = element_line(linewidth = 0.6, colour = "black"),
      axis.ticks = element_line(linewidth = 0.6, colour = "black"),
      axis.ticks.length = unit(0.18, "cm"),
      legend.position = "top",
      legend.title = element_blank(),
      legend.text = element_text(size = base_size * 0.9),
      plot.title = element_text(hjust = 0.5, face = "plain", size = base_size * 1.15),
      plot.margin = margin(8, 8, 8, 8)
    )
}

label_fun <- label_number(big.mark = ",")

plot_top <- function(panel_id) {
  dat <- top_data |> filter(panel == panel_id)
  ggplot(dat, aes(wavelength, value, color = series, fill = series)) +
    geom_ribbon(aes(ymin = value - se, ymax = value + se), alpha = 0.28, linewidth = 0) +
    geom_line(linewidth = 1.25) +
    scale_color_manual(values = colors_main) +
    scale_fill_manual(values = colors_main) +
    scale_x_continuous(limits = c(200, 1200), breaks = seq(200, 1200, 200), labels = label_fun) +
    {if (panel_id == "a")
      scale_y_continuous(limits = c(0, 0.5), breaks = seq(0, 0.5, 0.1), labels = label_number(trim = TRUE))
      else
      scale_y_continuous(limits = c(1.0, 2.0), breaks = seq(1.0, 2.0, 0.2))
    } +
    labs(
      x = "Wavelength (nm)",
      y = if (panel_id == "a") expression("Imaginary refractive index (" * italic(k) * ")")
      else expression("Real refractive index (" * italic(n) * ")")
    ) +
    theme_pub(13) +
    theme(
      legend.direction = "horizontal",
      legend.box = "vertical",
      legend.position.inside = c(0.54, 0.97),
      legend.position = "inside",
      legend.justification = c(0.5, 1),
      panel.border = element_rect(fill = NA, colour = "grey25", linewidth = 0.8),
      plot.tag = element_text(size = 20, face = "bold"),
      plot.tag.position = c(0.01, 0.99)
    )
}

plot_bottom_group <- function(group_name, letter_id, y_max) {
  dat <- bottom_data |> filter(group == group_name)
  dat <- dat |>
    mutate(
      key = factor(
        paste(metric, size, sigma, sep = "_"),
        levels = c(
          "MAC_100_2", "MEC_100_2",
          "MAC_250_3", "MEC_250_3",
          "MAC_400_4", "MEC_400_4"
        )
      )
    )

  ggplot(dat, aes(wavelength, value, color = key, fill = key, linetype = key)) +
    geom_ribbon(aes(ymin = pmax(value - se, 0), ymax = value + se), alpha = 0.22, linewidth = 0) +
    geom_line(linewidth = 1.15) +
    scale_color_manual(
      values = c(
        "MAC_100_2" = "#3bb7b8", "MEC_100_2" = "#3bb7b8",
        "MAC_250_3" = "#a6b97b", "MEC_250_3" = "#a6b97b",
        "MAC_400_4" = "#ff9d63", "MEC_400_4" = "#ff9d63"
      ),
      labels = c(
        expression(paste("MAC (", italic(d[g]), " = 100, ", sigma[g], " = 2)")),
        expression(paste("MEC (", italic(d[g]), " = 100, ", sigma[g], " = 2)")),
        expression(paste("MAC (", italic(d[g]), " = 250, ", sigma[g], " = 3)")),
        expression(paste("MEC (", italic(d[g]), " = 250, ", sigma[g], " = 3)")),
        expression(paste("MAC (", italic(d[g]), " = 400, ", sigma[g], " = 4)")),
        expression(paste("MEC (", italic(d[g]), " = 400, ", sigma[g], " = 4)"))
      )
    ) +
    scale_fill_manual(
      values = c(
        "MAC_100_2" = "#3bb7b8", "MEC_100_2" = "#3bb7b8",
        "MAC_250_3" = "#a6b97b", "MEC_250_3" = "#a6b97b",
        "MAC_400_4" = "#ff9d63", "MEC_400_4" = "#ff9d63"
      ),
      guide = "none"
    ) +
    scale_linetype_manual(
      values = c(
        "MAC_100_2" = "22", "MEC_100_2" = "solid",
        "MAC_250_3" = "22", "MEC_250_3" = "solid",
        "MAC_400_4" = "22", "MEC_400_4" = "solid"
      ),
      guide = "none"
    ) +
    scale_x_continuous(limits = c(200, 1200), breaks = seq(200, 1200, 200), labels = label_fun) +
    scale_y_continuous(limits = c(0, y_max), breaks = pretty_breaks(5)) +
    labs(x = "Wavelength (nm)", y = expression("Mass cross-section (" * m^2 * " g"^-1 * ")")) +
    annotate("text", x = 710, y = y_max * 0.88, label = group_name, size = 8 / .pt, family = "Arial") +
    theme_pub(11.5) +
    theme(
      legend.position.inside = c(0.60, 0.77),
      legend.position = "inside",
      legend.justification = c(0, 1),
      legend.text = element_text(hjust = 0),
      panel.border = element_rect(fill = NA, colour = "grey25", linewidth = 0.8),
      plot.tag = element_text(size = 18, face = "bold"),
      plot.tag.position = c(0.01, 0.99)
    )
}

mp_data <- mp_data |>
  mutate(
    key = factor(
      paste(toupper(metric), series),
      levels = c(
        "MAC white", "MEC white",
        "MAC blue", "MEC blue",
        "MAC red", "MEC red",
        "MAC yellow", "MEC yellow",
        "MAC black", "MEC black"
      )
    )
  )

plot_h <- ggplot(mp_data,
                 aes(wavelength, value,
                     color = key,
                     linetype = key)) +
  geom_line(linewidth = 1.2) +
  scale_color_manual(
    values = c(
      "MAC white" = "#d13cff", "MEC white" = "#d13cff",
      "MAC blue" = "#1976d2", "MEC blue" = "#1976d2",
      "MAC red" = "#ff3b00", "MEC red" = "#ff3b00",
      "MAC yellow" = "#ffa040", "MEC yellow" = "#ffa040",
      "MAC black" = "#000000", "MEC black" = "#000000"
    ),
    labels = c(
      "MAC white", "MEC white",
      "MAC blue", "MEC blue",
      "MAC red", "MEC red",
      "MAC yellow", "MEC yellow",
      "MAC black", "MEC black"
    )
  ) +
  scale_linetype_manual(
    values = c(
      "MAC white" = "22", "MEC white" = "solid",
      "MAC blue" = "22", "MEC blue" = "solid",
      "MAC red" = "22", "MEC red" = "solid",
      "MAC yellow" = "22", "MEC yellow" = "solid",
      "MAC black" = "22", "MEC black" = "solid"
    )
  ) +
  scale_x_continuous(limits = c(200, 1200), breaks = seq(200, 1200, 200), labels = label_fun) +
  scale_y_continuous(limits = c(0, 0.25), breaks = seq(0, 0.25, 0.05), labels = label_number(accuracy = 0.01, trim = TRUE)) +
  labs(x = "Wavelength (nm)", y = expression("Mass cross-section (" * m^2 * " g"^-1 * ")")) +
  annotate("text", x = 710, y = 0.225, label = "MPs", size = 8 / .pt, family = "Arial") +
  theme_pub(11.5) +
  theme(
    legend.position.inside = c(0.53, 0.84),
    legend.position = "inside",
      legend.justification = c(0.5, 1),
    legend.box = "horizontal",
    panel.border = element_rect(fill = NA, colour = "grey25", linewidth = 0.8),
    plot.tag = element_text(size = 18, face = "bold"),
    plot.tag.position = c(0.01, 0.99)
  )

top_row <- plot_top("a") + plot_top("b") + plot_layout(ncol = 2)

mid1 <- plot_bottom_group("White NPs", "c", 25) + plot_bottom_group("Blue NPs", "d", 20) + plot_bottom_group("Red NPs", "e", 30)
mid2 <- plot_bottom_group("Yellow NPs", "f", 20) + plot_bottom_group("Black NPs", "g", 30) + plot_h

final_plot <- top_row / mid1 / mid2 +
  plot_layout(heights = c(1.25, 1, 1)) +
  plot_annotation(tag_levels = "a") &
  theme(
    plot.tag = element_text(size = 22, face = "bold", family = "Arial"),
    plot.tag.position = c(0.01, 0.99)
  )

out_dir <- "C:/Users/郑新英/Desktop/rebuilt_reference_figure"
dir.create(out_dir, showWarnings = FALSE, recursive = TRUE)

png_path <- file.path(out_dir, "rebuilt_reference_figure_testdata_v2.png")
pdf_path <- file.path(out_dir, "rebuilt_reference_figure_testdata_v2.pdf")
ggsave(png_path, final_plot, width = 18, height = 15, units = "in", dpi = 300, bg = "white")
ggsave(pdf_path, final_plot, width = 18, height = 15, units = "in", device = cairo_pdf, bg = "white")
