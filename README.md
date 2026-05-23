# AI Agent On-Chain Executor

This repository provides a professional-grade bridge between AI models and Web3 infrastructure. In 2026, the convergence of AI and Blockchain requires agents that can not only "reason" but also "act" on-chain. This tool provides a secure execution environment for AI agents to manage assets autonomously.

## Features
- **Wallet Abstraction:** Securely wraps private keys for programmatic access by AI models.
- **Intent-Based Swaps:** Integrated with 1inch and Uniswap for optimized execution.
- **Guardrails & Limits:** Hard-coded transaction limits to prevent agent overspending.
- **Chain Agnostic:** Supports Ethereum, Base, and Arbitrum.

## Architecture
1. **Agent Layer:** Your LLM (GPT-4, Claude, etc.) generates an intent (e.g., "Swap 1 ETH for USDC").
2. **Parser:** Extracts the action, amount, and target token.
3. **Execution:** This library validates the request against safety rules and broadcasts the transaction.

## Installation
1. `npm install`
2. Configure `.env` with your RPC URL and Private Key.
3. `node executor.js`
