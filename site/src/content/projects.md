---
- name: RedSage
  subtitle: A Cybersecurity Generalist LLM
  meta: ICLR 2026 · First author
  topic: security
  text: An open cybersecurity assistant that runs locally, so security teams do not have to send sensitive data to an external API. Trained on 11.8B tokens of security-focused pretraining data and 266K agentic multi-turn samples, and evaluated on our RedSage-Bench.
  links:
    - label: Project
      href: https://risys-lab.github.io/RedSage/
    - label: Paper
      href: https://openreview.net/forum?id=W4FAenIrQ2
    - label: arXiv
      href: https://arxiv.org/abs/2601.22159
    - label: Code
      href: https://github.com/RISys-Lab/RedSage
    - label: Models
      href: https://huggingface.co/collections/RISys-Lab/redsage-models
  image: https://naufalso.github.io/assets/img/projects/redsage.jpg
- name: KaliBench
  subtitle: Cybersecurity Tool Use on Kali Linux
  meta: NeurIPS 2026 · Co-first author
  topic: security
  text: Can an LLM turn an analyst's request into a command that actually runs? KaliBench tests this with 8,504 verified query-command pairs across 1,642 Kali Linux tools. Its deterministic checks also serve as verifiable rewards, letting an 8B model approach a 685B MoE model.
  links:
    - label: Project
      href: https://risys-lab.github.io/KaliBench/
    - label: arXiv
      href: https://arxiv.org/abs/2610.02206
    - label: Code
      href: https://github.com/RISys-Lab/KaliBench
    - label: Data & Models
      href: https://huggingface.co/collections/RISys-Lab/kalibench-datasets-and-models
  image: https://naufalso.github.io/assets/img/projects/kalibench.jpg
- name: Cipher
  subtitle: LLM Helper for Penetration Testing
  meta: Sensors 2024 · Co-author
  topic: security
  text: An LLM-based assistant for ethical penetration testing, developed at Pusan National University.
  links:
    - label: Paper
      href: https://www.mdpi.com/1424-8220/24/21/6878
  image: https://naufalso.github.io/assets/img/projects/cipher.jpg
- name: SPARROW
  subtitle: Pixel-Grounded Video MLLMs
  meta: CVPR 2026 · Co-first author
  topic: multimodal
  text: A video MLLM that segments the objects you refer to and keeps tracking the same instance across frames. Tracked target features and joint box and mask tokens reduce drift and identity switches, with gains of up to +8.9 J&F on referring video segmentation.
  links:
    - label: Project
      href: https://risys-lab.github.io/SPARROW/
    - label: Paper
      href: https://openaccess.thecvf.com/content/CVPR2026/html/Alansari_SPARROW_Learning_Spatial_Precision_and_Temporal_Referential_Consistency_in_Pixel-Grounded_CVPR_2026_paper.html
    - label: arXiv
      href: https://arxiv.org/abs/2603.12382
    - label: Code
      href: https://github.com/RISys-Lab/SPARROW
  image: https://naufalso.github.io/assets/img/projects/sparrow.jpg
- name: ReasonCLIP-58M
  subtitle: Commonsense Reasoning Supervision for CLIP
  meta: ECCV 2026 · Co-author
  topic: multimodal
  text: Continual pretraining that teaches CLIP-style encoders visually grounded commonsense reasoning, using 58M reasoning captions. Used as a drop-in vision encoder in LLaVA-NeXT, it improves results without extra inference cost.
  links:
    - label: arXiv
      href: https://arxiv.org/abs/2606.26794
    - label: Code
      href: https://github.com/RISys-Lab/ReasonCLIP
  image: https://naufalso.github.io/assets/img/projects/reasonclip.jpg
- name: SAFIRE
  subtitle: Fire and Smoke Understanding in MLLMs
  meta: EMNLP 2026 Findings · Co-author
  topic: multimodal
  text: A safety-critical benchmark with 83K captioned images and 193K multiple-choice questions over 10 dimensions, from perception to reasoning. Ten open MLLMs average only 61.9%, which shows how far they are from being reliable in emergency scenarios.
  links:
    - label: Project
      href: https://risys-lab.github.io/SAFIRE/
    - label: arXiv
      href: https://arxiv.org/abs/2609.07823
    - label: Code
      href: https://github.com/RISys-Lab/SAFIRE
  image: https://naufalso.github.io/assets/img/projects/safire_campfire.jpg
  images:
    - https://naufalso.github.io/assets/img/projects/safire_campfire.jpg
    - https://naufalso.github.io/assets/img/projects/safire_volcano.jpg
    - https://naufalso.github.io/assets/img/projects/safire_burning_car.jpg
    - https://naufalso.github.io/assets/img/projects/safire_firework.jpg
- name: ACTIVE
  subtitle: Transferable 3D Physical Camouflage
  meta: ICCV 2023 · First author
  topic: robustness
  text: Adversarial camouflage that hides any 3D vehicle from object detectors. One texture transfers across 15 detectors, other vehicle classes, segmentation models, and the real world.
  links:
    - label: Project
      href: https://islab-ai.github.io/active-iccv2023/
    - label: Paper
      href: https://openaccess.thecvf.com/content/ICCV2023/html/Suryanto_ACTIVE_Towards_Highly_Transferable_3D_Physical_Camouflage_for_Universal_and_ICCV_2023_paper.html
    - label: Code
      href: https://github.com/islab-ai/active-iccv2023
  image: https://naufalso.github.io/assets/img/projects/active.jpg
- name: DTA
  subtitle: Differentiable Transformation Attack
  meta: CVPR 2022 · First author
  topic: robustness
  text: A neural network that learns how a photo-realistic simulator (CARLA) transforms a texture, which makes white-box camouflage optimization possible there. The resulting camouflage also fooled detectors on a scaled Tesla Model 3.
  links:
    - label: Project
      href: https://islab-ai.github.io/dta-cvpr2022/
    - label: Paper
      href: https://openaccess.thecvf.com/content/CVPR2022/html/Suryanto_DTA_Physical_Camouflage_Attacks_Using_Differentiable_Transformation_Network_CVPR_2022_paper.html
    - label: Code
      href: https://github.com/islab-ai/dta-cvpr2022
  image: https://naufalso.github.io/assets/img/projects/dta.jpg
- name: Cityscape-Adverse
  subtitle: Robustness Benchmark for Semantic Segmentation
  meta: IEEE Access 2025 · First author
  topic: robustness
  text: Uses diffusion-based image editing to create realistic adverse-condition versions of Cityscapes scenes, and measures how segmentation models hold up.
  links:
    - label: Paper
      href: https://ieeexplore.ieee.org/abstract/document/10870179/
    - label: Code
      href: https://github.com/naufalso/cityscape-adverse
  image: https://naufalso.github.io/assets/img/projects/cityscape_rainy.jpg
  images:
    - https://naufalso.github.io/assets/img/projects/cityscape_rainy.jpg
    - https://naufalso.github.io/assets/img/projects/cityscape_autumn.jpg
    - https://naufalso.github.io/assets/img/projects/cityscape_winter.jpg
    - https://naufalso.github.io/assets/img/projects/cityscape_sunny.jpg
- name: Adversarial Manhole
  subtitle: Patch Attack on Depth and Segmentation
  meta: WISA 2024 · First author
  topic: robustness
  text: An adversarial patch disguised as a manhole cover that misleads monocular depth estimation and semantic segmentation in driving scenes.
  links:
    - label: Paper
      href: https://link.springer.com/chapter/10.1007/978-981-96-1624-4_23
    - label: Code
      href: https://github.com/naufalso/adversarial-manhole
  image: https://naufalso.github.io/assets/img/projects/adversarial_manhole.jpg
- name: MUFKO
  subtitle: Muslim Friendly Korea
  meta: From 2020 · Co-founder
  topic: engineering
  text: A cross-platform mobile app that helps people find halal food and prayer spaces in Korea. I co-founded it and built the app, which has over 100,000 Google Play downloads.
  links:
    - label: Google Play
      href: https://play.google.com/store/apps/details?id=com.mufko.mobile
    - label: App Store
      href: https://apps.apple.com/app/mufko/id1500736574
  image: https://naufalso.github.io/assets/img/projects/mufko.jpg
- name: EROS
  subtitle: EEPIS Humanoid Robot Soccer
  meta: 2014 to 2017 · Team lead
  topic: engineering
  text: Led and programmed a kid-size humanoid soccer team that reached the RoboCup quarter-finals (2016) and placed 2nd runner-up in 2015. Introduced ROS to the research center.
  links:
    - label: 2016 qualification video
      href: https://www.youtube.com/watch?v=fqKxnZ-0cX4
    - label: 2015 qualification video
      href: https://www.youtube.com/watch?v=XTLJtFhVIRQ
  image: https://naufalso.github.io/assets/img/projects/eros.jpg
---
