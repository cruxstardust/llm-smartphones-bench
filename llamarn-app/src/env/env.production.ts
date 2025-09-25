import { Config } from '../types/Config';

const config: Config = {
  API_URL: '...',
  API_KEY: '...',
  VERSION: '0.0.1',
  MODEL_FAMILIES: {
    'Llama 3.2 3B': [],
    'Llama 3.1 8B': [],
  },
  BENCHMARK_SETTINGS: {
    WAIT_TIME: 30_000,
    OUTPUT_TOKENS: 50,
    RUNS: [
      { INPUT_TOKENS: 32 },
      { INPUT_TOKENS: 64 },
      { INPUT_TOKENS: 128 },
    ],
    AUTO_DELETE_MODELS: true,
    REPEAT_TIMES: 5,
  },
  CONVERSATION_SETTINGS: {
    messages: [],
    n_predict: 50,
    grammar: undefined,
    seed: 2137,
    temperature: 0,
    stop: [],
  },
};

export default config;
