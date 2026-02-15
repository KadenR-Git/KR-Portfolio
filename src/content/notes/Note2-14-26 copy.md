---
title: "MoE shrinking with REAP and Quantization"
date: "2-14-26"
type: "note"
tags: ["AI", "Inference", "MoE"]
---

I was able to find a smaller version of the Minimax-M2.1 model on Huggingface. This model has only 139B activated parameters, compared to the original's ~230B. At a Q4KM quant, it fits within my URAM buffer with room to spare, at only 80GB. 

While this seems a definite victory, LLMs aren't magical. This result was achieved using Cerebras's REAP methodology at a rate of 40%, meaning 40% of the expert's activated rates were pruned. The model was then retrained on key datasets (here relating to agenticism and coding, I believe). This leads to small drops in models performance in many relevant benchmarks, but could present glaring issues if I were to use this model for anything but the tasks it was finetuned on. Fortunately, that's not the path I wish to take.

So, then, this model is heavily REAPed and ready for local inference on my APU. It has performed admirably in my testing so far, but I haven't quite put it through the ringer. Still, outperformance of the older GPTOSS model seems to be a given.

The only remaining issue I'm encountering is that of inference speed. At a ~4.3% expert activation rate, the original model was very efficient. Now, the parameter count has almost been halved, but the activated expert count remains the same, resulting in an activation rate of ~7.2%. With 10B activated parameters, the model runs at ~25tk/s, which can be sluggish at time. Prompt processing performance also leaves something to be desired. 

Further experiments will likely explore methods of inference speedups.

-K