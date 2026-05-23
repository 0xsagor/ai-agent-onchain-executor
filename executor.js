const { ethers } = require("ethers");
require("dotenv").config();

// Safety configuration to prevent AI mistakes
const MAX_SWAP_AMOUNT_USD = 500; 

class AgentExecutor {
  constructor(rpcUrl, privateKey) {
    this.provider = new ethers.JsonRpcProvider(rpcUrl);
    this.wallet = new ethers.Wallet(privateKey, this.provider);
  }

  /**
   * Validates and executes a token swap intent
   * @param {string} tokenIn - Address of token to sell
   * @param {string} tokenOut - Address of token to buy
   * @param {string} amount - Human readable amount
   */
  async executeSwap(tokenIn, tokenOut, amount) {
    console.log(`[Agent] Attempting to swap ${amount} of ${tokenIn}...`);

    // 1. Safety Check (Mock check for simplicity)
    if (parseFloat(amount) > 10) { 
        throw new Error("Transaction exceeds AI safety guardrails.");
    }

    try {
        // In a real scenario, integrate with 1inch or Uniswap SDK here
        const tx = {
            to: tokenOut,
            value: ethers.parseEther(amount),
            gasLimit: 21000,
        };

        const response = await this.wallet.sendTransaction(tx);
        console.log(`[Success] Transaction Hash: ${response.hash}`);
        return response.hash;
    } catch (error) {
        console.error("[Error] Execution failed:", error.message);
    }
  }
}

// Example usage
const executor = new AgentExecutor(process.env.RPC_URL, process.env.PRIVATE_KEY);
// executor.executeSwap("ETH", "USDC", "0.05");

module.exports = AgentExecutor;
