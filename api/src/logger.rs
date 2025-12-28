use tracing_subscriber::{fmt, prelude::*, EnvFilter};

pub fn init_logger() {
    let timer = fmt::time::ChronoUtc::rfc_3339();
    let filter = EnvFilter::from_default_env();

    tracing_subscriber::registry()
        .with(filter)
        .with(fmt::layer().with_timer(timer))
        .init();
}
