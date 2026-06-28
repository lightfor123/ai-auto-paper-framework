"""Interactive time-slider scatter map template."""

import plotly.express as px


def plot_timeslider_map(df, lat="lat", lon="lon", time="time", color=None, size=None, title=None):
    fig = px.scatter_geo(
        df,
        lat=lat,
        lon=lon,
        animation_frame=time,
        color=color,
        size=size,
        title=title,
    )
    return fig

