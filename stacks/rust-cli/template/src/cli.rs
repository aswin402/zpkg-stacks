use clap::{Parser, Subcommand};

#[derive(Debug, Parser)]
#[command(name = "{{ project_name | kebab }}", version, about = "{{ project_name }} CLI")]
pub struct Cli {
    /// Increase log verbosity
    #[arg(short, long, global = true)]
    pub verbose: bool,

    #[command(subcommand)]
    pub command: Command,
}

#[derive(Debug, Subcommand)]
pub enum Command {
    /// Greet a target
    Greet {
        /// Target name to greet
        #[arg(default_value = "world")]
        name: String,
    },
}
