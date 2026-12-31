pub mod cli;

use anyhow::Result;
use cli::{Cli, Command};

pub fn run(args: Cli) -> Result<String> {
    match args.command {
        Command::Greet { name } => Ok(format!("Hello, {name}!")),
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use clap::Parser;

    #[test]
    fn greets_custom_name() -> Result<()> {
        let parsed = Cli::try_parse_from(["{{ project_name | kebab }}", "greet", "rust"])?;
        assert_eq!(run(parsed)?, "Hello, rust!");
        Ok(())
    }
}
