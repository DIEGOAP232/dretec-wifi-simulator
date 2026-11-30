import numpy as np


def simulate_wifi(
    width: float,
    height: float,
    frequency: float,
    tx_power: float,
    ap_x: float,
    ap_y: float,
    path_loss_exponent: float = 3.0,
    resolution: float = 0.5,
):
    if width <= 0 or height <= 0:
        raise ValueError("Las dimensiones deben ser positivas.")

    if frequency <= 0 or resolution <= 0:
        raise ValueError("Frecuencia y resolución deben ser positivas.")

    if path_loss_exponent <= 0:
        raise ValueError("El exponente de pérdida debe ser positivo.")

    if not (0 <= ap_x <= width and 0 <= ap_y <= height):
        raise ValueError("El punto de acceso está fuera del ambiente.")

    x = np.arange(0, width + resolution, resolution)
    y = np.arange(0, height + resolution, resolution)

    xx, yy = np.meshgrid(x, y)

    distance = np.sqrt((xx - ap_x) ** 2 + (yy - ap_y) ** 2)

    distance = np.maximum(distance, 1.0)

    wavelength = 0.3 / frequency

    path_loss_reference = (
        20 * np.log10(4 * np.pi / wavelength)
    )

    path_loss = (
        path_loss_reference
        + 10 * path_loss_exponent * np.log10(distance)
    )

    rssi = tx_power - path_loss

    coverage_percentage = float(
        np.mean(rssi >= -67) * 100
    )

    return {
        "x": x.tolist(),
        "y": y.tolist(),
        "rssi": np.round(rssi, 2).tolist(),
        "coverage_percentage": round(coverage_percentage, 2),
        "minimum_rssi": round(float(np.min(rssi)), 2),
        "maximum_rssi": round(float(np.max(rssi)), 2),
        "grid_width": len(x),
        "grid_height": len(y),
        "coverage_threshold": -67,
    }