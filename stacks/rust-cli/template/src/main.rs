use anyhow::Result;
use clap::Parser;
use tracing_subscriber::EnvFilter;
use {{ project_name | snake }}::cli::Cli;

fn main() -> Result<()> {
    let args = Cli::parse();
    let default_level = if args.verbose { "debug" } else { "info" };
    tracing_subscriber::fmt()
        .with_env_filter(
            EnvFilter::try_from_default_env().unwrap_or_else(|_| EnvFilter::new(default_level)),
        )
        .with_writer(std::io::stderr)
        .init();

    let output = {{ project_name | snake }}::run(args)?;
    println!("{output}");
    Ok(())
}
