/* Mentor lessons are keyed by stable replay event IDs, not the displayed step number. */
window.DEEP_RESEARCH_MENTOR = {
  "file:.gitignore": {
    title: "Start with a clean project",
    intro: "Before writing application logic, we create an empty .gitignore file at the project root. Git uses this conventional filename to decide which untracked files should stay outside version control.",
    sections: [
      {title: "Why start here?", text: "This research agent will eventually use API keys, Python environments, local databases and generated benchmark results. None of those should accidentally become part of the source code history."},
      {title: "What exists after this step", text: "The file exists, but it has no rules yet. Simply creating it does not protect credentials or ignore any files. In the next step we add the actual exclusion patterns."}
    ]
  },
  ".gitignore#L1-L9": {
    title: "Keep secrets and generated files out of Git",
    intro: "Now we fill .gitignore with nine patterns. The goal is to track reproducible source code, not machine-specific state or credentials.",
    sections: [
      {title: "Read the patterns", items: [
        "`.env` and `.streamlit/secrets.toml` exclude local credential files. The versioned `.env.example` can still document what settings are needed.",
        "`.venv/`, `baseline/.venv/`, `__pycache__/` and `.pytest_cache/` exclude local environments and regenerable Python/test caches.",
        "`*.sqlite` and `*.sqlite-*` exclude SQLite databases and their sidecar files. `results/` excludes locally generated evaluation outputs."
      ]},
      {title: "Important distinction", text: "Git ignore rules apply to untracked files; they do not remove a secret already committed. Never put real API keys in a tracked file. If a key was exposed, revoke or rotate it."}
    ]
  },
  "file:pyproject.toml": {
    title: "Create the Python project manifest",
    intro: "We create pyproject.toml in the same root as .gitignore. Think of it as the project's technical contract: it will describe the Python version, dependencies and tool configuration.",
    sections: [
      {title: "Why TOML?", text: "TOML is a structured configuration format. Sections use brackets, and options use key-value pairs. Python tooling can read a shared manifest instead of relying on a scattered set of setup instructions."},
      {title: "After this step", text: "The manifest is still empty. No dependency has been declared or installed yet. Next, we write the [project] section so a package manager knows what this application needs."}
    ]
  },
  "pyproject.toml#L1-L15": {
    title: "Declare the dependencies for the research agent",
    intro: "The [project] section names the application, gives it version 0.1.0 and requires Python 3.12 or 3.13. The dependencies list describes the libraries the application needs.",
    sections: [
      {title:"How the libraries fit together", items:[
        "`langgraph` runs the research workflow as a graph; `langchain` and `langchain-openai` connect model-facing code to the LLM.",
        "`langgraph-checkpoint-sqlite` enables persisted graph checkpoints, so later execution can recover saved state.",
        "`tavily-python` provides search; `pydantic` validates structured data; `python-dotenv` loads environment configuration.",
        "`streamlit` builds the browser interface, while `openai` supplies the direct SDK for model calls."
      ]},
      {title:"Read a version constraint", text:"`langgraph>=1,<2` permits releases from major version 1 and excludes version 2. This declares compatibility bounds, not exact locked versions. Writing the list does not install anything or contact a provider."}
    ]
  },
  "pyproject.toml#L17-L18": {
    title: "Separate development tools from runtime dependencies",
    intro: "The application dependencies are already listed. Now [dependency-groups] adds a dev group containing pytest.",
    sections:[
      {title:"Why pytest?", text:"We will need repeatable checks for research nodes, schemas, citation verification and other behavior. Pytest discovers and executes tests, then reports passing assertions or failures."},
      {title:"Why a separate group?", text:"Testing tools are useful during development and verification but are not part of the core research functionality. Keeping them in a dev group makes that responsibility explicit."},
      {title:"Read the version range", text:"`pytest>=8,<10` allows supported releases in the 8.x and 9.x range. No tests are written or executed at this step; this only declares the test dependency."}
    ]
  },
  "pyproject.toml#L20-L21": {
    title: "Configure uv for a standalone application",
    intro: "Under [tool.uv], package = false tells uv not to treat this project itself as a distributable Python package.",
    sections:[
      {title:"Application versus package", text:"Our code lives in root-level Python modules. We want to run scripts and the Streamlit app directly in the project environment, without needing uv to install the local project as a package."},
      {title:"What this setting changes", text:"uv can still manage and install the declared dependencies. `package = false` disables packaging of the project itself; it does not disable dependency installation or Python imports."},
      {title:"Next", text:"With the environment configuration ready, we can tell pytest where its tests will live and how it should locate these root-level modules."}
    ]
  },
  "pyproject.toml#L23-L25": {
    title: "Tell pytest where to find tests and imports",
    intro: "The [tool.pytest.ini_options] section establishes two rules so tests run consistently from the project root.",
    sections:[
      {title:"Understand both settings", items:[
        "`testpaths = [\"tests\"]` directs pytest's default discovery to the tests directory. That directory will contain the project's verification files later in the replay.",
        "`pythonpath = [\".\"]` prepends the project root to Python's import path during testing, making root modules such as models.py and graph.py available to test files."
      ]},
      {title:"What is ready now?",text:"We have configured the test runner, but we have not created tests, installed libraries or run the suite yet. This completes the manifest's initial setup."}
    ]
  },
  "file:.env.example": {
    title: "Create a safe configuration template",
    intro: "Next we create an empty .env.example. Unlike the private .env file, this template is meant to be tracked in Git and shared with anyone setting up the project.",
    sections:[
      {title:"Why two files?",text:"The example documents the names of required settings, while the local .env will hold real values. This lets another developer configure their own accounts without needing ours."},
      {title:"How it connects to step 2",text:"The .gitignore already excludes .env. It does not exclude .env.example, which is why the template can safely be part of the project when it contains placeholders only."},
      {title:"After this step",text:"The template exists but is empty. No API key, model setting or provider connection has been configured yet."}
    ]
  },
  ".env.example#L1-L5": {
    title: "Configure model, search and concurrency settings",
    intro: "We add the first five environment variables. They separate service configuration from application code.",
    sections:[
      {title:"What each variable controls", items:[
        "`OPENAI_API_KEY` and `TAVILY_API_KEY` are blank placeholders for model and web-search authentication. Real keys belong in your untracked .env.",
        "`LLM_MODEL` and `FAST_MODEL` both default to `openai:gpt-4o-mini` here. Separate names allow later configuration of the main and fast model roles independently.",
        "`MAX_CONCURRENCY=3` sets the configured parallelism limit. Later settings code reads it, and the graph runner uses it to limit concurrently executing work."
      ]},
      {title:"What has actually happened?",text:"Only the template was updated. No real credentials were added, no API requests were made and no agent execution has started."}
    ]
  },
  ".env.example#L6-L13": {
    title: "Prepare configurable usage-cost estimates",
    intro: "A deep research workflow can call models and search repeatedly. We need a way to estimate what that work costs without hard-coding provider pricing.",
    sections:[
      {title:"Read the configuration", items:[
        "`FAST_INPUT_USD_PER_M` and `FAST_OUTPUT_USD_PER_M` represent fast-model input and output prices per million tokens.",
        "`LLM_INPUT_USD_PER_M` and `LLM_OUTPUT_USD_PER_M` do the same for the main model. `SEARCH_USD_PER_CALL` prices each search call separately.",
        "`BASELINE_INPUT_USD_PER_M` and `BASELINE_OUTPUT_USD_PER_M` let evaluation use separate model rates for the comparison baseline."
      ]},
      {title:"How the estimate will work",text:"For a model token count, multiply by the corresponding USD-per-million rate and divide by 1,000,000. For search, multiply calls by the per-call rate. For example, 2,000 input tokens at a hypothetical $1 per million cost $0.002."},
      {title:"Why all values are blank",text:"Rates depend on the provider and model. The project leaves them for configuration; later usage accounting can return an unavailable estimate when rates are missing rather than inventing a total. This step neither sets actual prices nor incurs charges."}
    ]
  }
};

/* Complete authored mentor lessons for replay steps 11–137. */
Object.assign(window.DEEP_RESEARCH_MENTOR, {
  ".env.example#L14-L15": {
    "title": "Optional tracing without committing a secret",
    "intro": "The last two lines of the example environment file introduce optional LangSmith tracing. Observe the leading hash signs: these are comments, so neither setting is enabled simply because the template exists.",
    "sections": [
      {
        "title": "What tracing adds",
        "text": "`LANGSMITH_TRACING=true` is a possible opt-in for compatible LangChain/LangGraph tracing. Traces can help investigate which graph nodes ran and what model calls happened. `LANGSMITH_API_KEY` would authenticate that integration. This is separate from the OpenAI and Tavily credentials used to perform research."
      },
      {
        "title": "Why keep it optional?",
        "text": "A developer may not want external tracing or transmission of research inputs. Enable it only deliberately in a private local environment with appropriate credentials and data-handling choices. Nothing in these two lines starts tracing, makes a network call, or contains an actual secret. The template is now complete."
      }
    ]
  },
  "file:settings.py": {
    "title": "Create the settings module",
    "intro": "We move from declaring configuration to giving Python a single place to read it. The empty settings.py file will become the entry point for runtime settings shared by the scratch exercise, the service adapter and the application.",
    "sections": [
      {
        "title": "Why centralize configuration?",
        "text": "If each caller independently reads model names or search keys, defaults and error behavior can drift. A shared Settings object gives every consumer the same source of truth and reduces duplication when values change."
      },
      {
        "title": "What is present now?",
        "text": "Only the file has been introduced. There are no imports, environment reads or validation rules yet. The next blocks establish the imports, describe the settings fields and implement a factory that constructs them from the local environment."
      }
    ]
  },
  "settings.py#L1-L4": {
    "title": "Import the configuration building blocks",
    "intro": "The opening docstring states the policy: local settings are read without writing secrets into the repository. Three imports supply the mechanisms used by the next two blocks.",
    "sections": [
      {
        "title": "Read the imports",
        "text": "`os` will provide access to the current process environment through os.getenv and os.environ. `dataclass` is a Python standard-library decorator that can generate the initializer for a settings object from its declared fields. `load_dotenv` comes from python-dotenv, the library declared earlier in pyproject.toml, and can load values from a local .env file."
      },
      {
        "title": "Why this combination?",
        "text": "Configuration can be supplied through the shell or a developer's private file instead of being embedded in source. Importing these names does not itself load .env or validate credentials; the factory will do that explicitly."
      }
    ]
  },
  "settings.py#L7-L12": {
    "title": "Define the immutable settings object",
    "intro": "Settings is a dataclass with four declared fields: fast_model, llm_model, tavily_key and max_concurrency. Instead of passing loose dictionaries or unrelated strings around the project, callers receive one object with named configuration properties.",
    "sections": [
      {
        "title": "Understand the fields",
        "text": "The first two strings identify independent model roles. The third carries the local search credential in memory, while the integer controls how many units of work may execute concurrently. These annotations describe the expected types, but a plain dataclass does not automatically validate every runtime type."
      },
      {
        "title": "Why frozen=True?",
        "text": "The generated dataclass initializer accepts the four values, and frozen mode prevents ordinary reassignment afterward. This protects a running workflow from accidental configuration mutation. It is not encryption or secret storage; avoid logging the key. Next we construct valid instances from environment variables."
      }
    ]
  },
  "settings.py#L14-L24": {
    "title": "Load, validate and bound runtime configuration",
    "intro": "The class method from_env turns the template we created earlier into a usable Settings instance. Calling the factory first invokes load_dotenv, then checks for both required API credentials before setting up any clients.",
    "sections": [
      {
        "title": "Follow the validation",
        "text": "`os.getenv` returns the environment value or a fallback. Missing or empty OPENAI_API_KEY or TAVILY_API_KEY leads to a ValueError with actionable setup instructions. The two model variables have defaults, while os.environ retrieves the already-checked Tavily key. Because this is a class method, cls constructs the appropriate settings class."
      },
      {
        "title": "Why clamp concurrency?",
        "text": "The nested expression converts MAX_CONCURRENCY to an integer, defaults to 3, then constrains it to 1 through 5. For example, 9 becomes 5 and 0 becomes 1. A malformed noninteger still raises ValueError; the code does not silently repair it. The limit later constrains graph execution rather than launching tasks here."
      }
    ]
  },
  "file:react_scratch.py": {
    "title": "Introduce the framework-free research exercise",
    "intro": "The new react_scratch.py file is a small experimental program, deliberately separate from the eventual LangGraph workflow. It lets us learn how a language model requests a tool and how Python returns the tool's result.",
    "sections": [
      {
        "title": "Why build this before the graph?",
        "text": "A framework can hide message formatting, tool call IDs and termination decisions. Seeing the plain SDK loop first makes it easier to understand why the later production graph has explicit nodes, bounded rounds and validation."
      },
      {
        "title": "What will belong here?",
        "text": "The file will define an allowed read-only search tool, run a bounded exchange with the model, and expose a simple command-line entry point. At this step it remains empty; the production agent, evidence verification and user interface do not exist yet."
      }
    ]
  },
  "react_scratch.py#L1-L6": {
    "title": "Prepare direct model and search clients",
    "intro": "The scratch module starts with a docstring describing an important limit: no more than six model turns. Its imports are intentionally small so we can see the mechanics beneath agent frameworks.",
    "sections": [
      {
        "title": "Understand the roles",
        "text": "`argparse` will convert a command-line question into a Python value. `json` will decode tool arguments and encode tool responses. The OpenAI SDK supplies the chat-completions client, TavilyClient supplies public search, and Settings reuses the model names and validated local credentials from the previous module."
      },
      {
        "title": "Why use the SDK directly?",
        "text": "This exercise is not yet the production LangGraph agent. It isolates the tool-calling protocol without depending on the graph's routing or output schemas. No clients have been constructed and no provider calls occur in this import block."
      }
    ]
  },
  "react_scratch.py#L9-L13": {
    "title": "Describe the only permitted tool",
    "intro": "TOOLS is a list containing one function declaration: web_search. The model receives its name, purpose and a JSON Schema describing the expected arguments. This describes an operation available to the model; it does not execute it or expose arbitrary Python functions.",
    "sections": [
      {
        "title": "Read the schema",
        "text": "The argument object has a required property named query whose type is string. Setting additionalProperties to false expresses that extra argument fields are not part of the contract. The surrounding type and function objects use the chat client's tool-declaration format."
      },
      {
        "title": "Why keep the tool small?",
        "text": "Generating a tool request is not the same as authorizing an operation. The next block checks the function name, parses the JSON, validates query length and actually calls the injected search function. Schema guidance alone is not a complete runtime security boundary."
      }
    ]
  },
  "react_scratch.py#L16-L44": {
    "title": "Implement the bounded tool-calling loop",
    "intro": "The react function accepts a research question, an injected chat client, an injected search callable and a model name. It builds system and user messages, then performs at most six model turns. The system message asks for cited evidence and treats retrieved pages as untrusted data.",
    "sections": [
      {
        "title": "Follow one turn",
        "text": "The chat client receives messages plus TOOLS. We store the returned assistant message with model_dump(exclude_none=True), then check its tool_calls. If there are none, the function returns the model's text or an empty string. Otherwise each of the first five calls must name web_search, contain parseable JSON and supply a nonempty string query no longer than 500 characters."
      },
      {
        "title": "Preserve the conversation protocol",
        "text": "Python calls search and serializes its result; exceptions become a JSON error containing the exception class. Every tool response carries the original tool_call_id. Even calls beyond the five-call budget receive explicit error responses so the message sequence remains complete."
      },
      {
        "title": "Why these limits matter",
        "text": "Six model turns and five executed tools per turn bound this particular loop, not provider-wide usage. If the model never returns final text, the function returns a stopped message. The scratch answer is not yet independently citation-verified; that comes later."
      }
    ]
  },
  "react_scratch.py#L47-L61": {
    "title": "Wire the scratch exercise to real providers",
    "intro": "main connects the reusable react loop to the command line. argparse requires one positional question, Settings.from_env validates the local keys, and the configured fast-model name is adapted for the direct OpenAI client.",
    "sections": [
      {
        "title": "Follow the model and search setup",
        "text": "removeprefix strips openai: when present. A remaining colon triggers an error because this exercise expects an OpenAI-compatible model name. The nested search function calls Tavily with at most five results, requests raw page content and sets a 45-second timeout. It keeps only results with string raw_content and truncates each to 4,000 characters."
      },
      {
        "title": "Connect the pieces",
        "text": "The final print invokes react with an OpenAI client configured for two retries and a 60-second timeout, the nested search function and the model. Defining main does not contact providers; calling it requires configured credentials and may incur real usage. This exercise is useful groundwork, not the later validated reporting pipeline."
      }
    ]
  },
  "react_scratch.py#L64-L65": {
    "title": "Control when the scratch program runs",
    "intro": "The final guard compares Python's module name with the special value __main__. When the module is executed directly as a script, the condition is true and main runs. Importing react_scratch from another module gives it its ordinary module name instead.",
    "sections": [
      {
        "title": "Why this matters",
        "text": "Without the guard, importing the exercise for reuse or testing could immediately parse command-line arguments, look for API keys or make network requests. Separating definitions from execution allows functions to be inspected and reused without those side effects."
      },
      {
        "title": "What is complete now?",
        "text": "The direct tool-calling demonstration has its entry point. Running it with a question and valid provider setup is a separate action; the replay has only built the code. Next we establish stronger contracts for the production research workflow."
      }
    ]
  },
  "file:models.py": {
    "title": "Introduce the typed research contracts",
    "intro": "Create models.py to define the shapes exchanged between model-facing code and graph nodes. Natural-language model output can vary, so reliable downstream processing needs explicit expectations rather than assuming that every response contains the right fields.",
    "sections": [
      {
        "title": "Why a separate module?",
        "text": "Plans, extracted findings, reflection decisions and verification results will be used by multiple parts of the application. A shared module keeps the schema definitions independent of provider calls and routing, reducing coupling."
      },
      {
        "title": "What will this file contain?",
        "text": "We will use Pydantic models to validate structured LLM output and TypedDict definitions to describe graph state. At creation the module is empty, so it has not validated anything yet. The following blocks build the individual contracts one at a time."
      }
    ]
  },
  "models.py#L1-L4": {
    "title": "Choose validation and state-description primitives",
    "intro": "The imports in models.py divide into two responsibilities. Pydantic provides runtime models and validators; Python's typing tools describe the state that flows through LangGraph.",
    "sections": [
      {
        "title": "Understand the tools",
        "text": "`BaseModel` creates structured objects with field validation. `Field` attaches constraints such as the size of a list, and `model_validator` checks relationships among multiple fields. TypedDict describes a dictionary whose named keys have expected types, while Annotated attaches extra metadata to a type."
      },
      {
        "title": "Why import operator.add?",
        "text": "The graph will send separate research tasks to multiple workers. Their findings must be accumulated instead of overwritten, so the eventual list field is annotated with add as its reducer. The import does not merge anything yet; the ResearchState declaration will connect it to graph state later."
      }
    ]
  },
  "models.py#L7-L9": {
    "title": "Define a bounded research plan",
    "intro": "Plan inherits BaseModel and declares two fields. sub_questions must be a list of strings with at least three and at most five elements. counter_evidence_index is an integer identifying which question is designated to investigate disagreement or limitations.",
    "sections": [
      {
        "title": "Why three to five?",
        "text": "Independent search questions let the agent decompose a broad research request. A lower bound encourages coverage, while an upper bound controls fan-out and limits how much work the next node can dispatch. These are schema constraints, not claims about perfect research quality."
      },
      {
        "title": "What still needs checking?",
        "text": "A list can meet the length requirement while containing whitespace-only values or repeated questions. The integer might point beyond the list. Field-level validation cannot express all of those relationships here, so the next block adds a model-level validator."
      }
    ]
  },
  "models.py#L11-L19": {
    "title": "Validate the plan as a whole",
    "intro": "The after-mode model validator runs once Pydantic has parsed the individual fields. It constructs cleaned by stripping surrounding whitespace from each question, then rejects a logically invalid plan before the workflow can dispatch workers.",
    "sections": [
      {
        "title": "Trace the two checks",
        "text": "any(not q for q in cleaned) detects blank questions. The set built from q.casefold() contains unique case-insensitive values; if its length differs from the list length, duplicates exist. The second condition enforces zero-based indexing: counter_evidence_index must be at least zero and strictly less than the number of questions."
      },
      {
        "title": "Return a usable plan",
        "text": "After validation the cleaned list replaces the original questions and the method returns self, as required for this after validator. A three-question plan with index 2 is valid; index 3 is not. These checks ensure structure and distinctness, not that every question is objectively useful or that it truly finds counter-evidence."
      }
    ]
  },
  "models.py#L22-L26": {
    "title": "Model a single evidence-backed finding",
    "intro": "Finding defines the shape of a research worker's extracted item. It preserves four strings rather than emitting only a bare answer: the originating sub_question, a claim, a source URL and a snippet.",
    "sections": [
      {
        "title": "Why retain these together?",
        "text": "The claim represents what the evidence is supposed to support. The URL says where the evidence came from, and the snippet is intended to be an exact supporting excerpt. Keeping the sub-question connects the finding to the decomposition that produced it and helps later reflection identify covered topics."
      },
      {
        "title": "What this schema cannot guarantee",
        "text": "BaseModel checks the declared field structure and types. It does not prove that the URL was fetched, the quotation exists on the page, or the excerpt entails the claim. We will perform deterministic grounding checks in citations.py and additional support checks during verification."
      }
    ]
  },
  "models.py#L29-L30": {
    "title": "Bound the extraction response",
    "intro": "Extraction wraps a list of Finding objects in its own Pydantic model. A model-facing research call will return this structured envelope instead of expecting the agent to parse arbitrary prose or a free-form list.",
    "sections": [
      {
        "title": "Why limit it to four findings?",
        "text": "Field(max_length=4) caps the number of items in a single extraction. Each item must satisfy the Finding schema from the preceding step. Keeping the response small helps manage model output size and the amount of evidence carried into aggregation and reflection."
      },
      {
        "title": "What can the list contain?",
        "text": "There is no minimum specified, so zero findings is a valid response when the fetched evidence does not support useful claims. Four items are not automatically four trustworthy sources. The actual text and URLs still need to be matched against the retrieved pages, which the next research-related modules will do."
      }
    ]
  },
  "models.py#L33-L35": {
    "title": "Define the outcome of reflection",
    "intro": "Reflection describes the model's assessment after a research round. gaps holds up to five strings describing unresolved questions, and done is a boolean indicating whether the model considers research sufficient.",
    "sections": [
      {
        "title": "Why separate the fields?",
        "text": "The graph needs both the next questions and a decision about whether to continue. Representing those explicitly allows Python to inspect them and route the workflow instead of interpreting a paragraph of model prose."
      },
      {
        "title": "A schema is not the loop policy",
        "text": "A model can return conflicting signals, such as done=True with nonempty gaps. The later reflector only schedules another round when the decision, cleaned gaps and hard round limit permit it. This class establishes the data contract; it does not dispatch work or guarantee that the model has found every gap."
      }
    ]
  },
  "models.py#L38-L40": {
    "title": "Represent a support judgment",
    "intro": "Support carries a boolean supported value and a textual reason. The verifier will use this shape when asking a model whether particular evidence actually supports a factual statement in a draft.",
    "sections": [
      {
        "title": "Why include the reason?",
        "text": "The boolean provides a machine-readable decision that code can act on. The reason records the model's explanation, which can help diagnose a missing or inadequate excerpt when a report fails verification. Keeping the fields separate avoids trying to infer the decision by searching an arbitrary explanation for a word."
      },
      {
        "title": "Understand its limit",
        "text": "The schema checks that a structured decision can be parsed; it does not make the judgment infallible. A model-based verifier can still make mistakes, which is why deterministic URL, citation and report checks remain important. Later graph code determines whether a failed judgment should block publication."
      }
    ]
  },
  "models.py#L43-L44": {
    "title": "Label factual sentences by index",
    "intro": "FactualLabel contains factual_indices, a list of integers. Rather than requesting paraphrases of factual sentences, this contract lets the model identify positions in a list of existing draft sentences.",
    "sections": [
      {
        "title": "Why use indices?",
        "text": "The original text can remain unchanged and Python can map each returned index to exactly the sentence supplied to the model. This makes it possible to calculate citation coverage over factual sentences and to focus support verification on specific claims without relying on fuzzy text matching."
      },
      {
        "title": "What is not enforced here?",
        "text": "The list has no index-range constraint or uniqueness rule in this class, because the number of sentences varies per report. Later graph verification rejects out-of-range indices, while the report inspector deduplicates indices using a set. Classification is model-based and can miss assertions; it is not a proof of factual accuracy."
      }
    ]
  },
  "models.py#L47-L57": {
    "title": "Define the shared graph state and its reducer",
    "intro": "ResearchState is a TypedDict with total=False, so the declared keys describe the expected state without requiring every field to exist at every intermediate node. The original question, sub-questions, findings, sources, round counter, draft, verdict, errors, rewrites and metrics form the workflow's working memory.",
    "sections": [
      {
        "title": "Why findings is different from other fields",
        "text": "`Annotated[list[dict], add]` attaches operator.add to the findings list. LangGraph uses that reducer to accumulate partial findings returned by multiple research workers, rather than having parallel writes overwrite each other. Lists are concatenated; this does not remove duplicate evidence. The source-numbering stage handles deduplication later."
      },
      {
        "title": "Follow state through the workflow",
        "text": "Planner updates sub_questions and counters, workers append findings, reflection may change the next questions, the writer supplies sources and report, and verification sets the verdict and metrics. Plain fields use the graph's normal update behavior. TypedDict describes structure; it is not Pydantic runtime validation. The runner will initialize a consistent starting state."
      }
    ]
  },
  "models.py#L60-L61": {
    "title": "Define the small worker input",
    "intro": "WorkerState is a TypedDict with one required string key, sub_question. The distinction from ResearchState is intentional: a dispatched research worker needs to answer a particular search question, not receive the full global workflow state.",
    "sections": [
      {
        "title": "How this supports fan-out",
        "text": "Later the dispatcher constructs a Send object for each question. Every Send carries a small dictionary matching WorkerState, allowing the same research node to run independently for different inputs. Each execution can return a partial update containing findings."
      },
      {
        "title": "Why avoid sharing everything?",
        "text": "A focused input reduces accidental interdependencies and makes worker behavior easier to test. The graph's findings reducer reconnects these separate updates to the main state. The declaration does not launch tasks, enforce concurrency or check facts; those responsibilities belong to the graph and service layer."
      }
    ]
  },
  "file:services.py": {
    "title": "Introduce the provider boundary",
    "intro": "Create services.py as the bridge between the workflow and external model and search services. Rather than putting every API request directly inside a graph node, we will centralize model initialization, retries, result filtering and usage accounting here.",
    "sections": [
      {
        "title": "Why isolate these calls?",
        "text": "Provider APIs can fail, return incomplete metadata or produce unexpected output. A dedicated boundary gives the rest of the application a common way to handle those conditions. It also makes the graph testable with a fake object implementing structured, write and search methods."
      },
      {
        "title": "What is created now?",
        "text": "Just the Python module, with no clients, functions or network operations yet. Subsequent blocks build reusable helpers before the Services class. This separation will later allow offline tests to exercise full graph behavior without provider credentials."
      }
    ]
  },
  "services.py#L1-L10": {
    "title": "Import tools for the provider boundary",
    "intro": "The module docstring describes three responsibilities: provider access, retry limits and thread-safe usage accounting. Its imports provide the building blocks for all three.",
    "sections": [
      {
        "title": "Follow the standard-library roles",
        "text": "json serializes untrusted research data, os reads price configuration, time supplies delays, and threading provides a lock. Counter conveniently accumulates counts whose initial values can be zero. urlsplit and urlunsplit let the code inspect and reconstruct URLs without manually splitting on punctuation."
      },
      {
        "title": "Connect to model and search clients",
        "text": "init_chat_model comes from LangChain's chat-model interface; TavilyClient supplies web search; Settings supplies local runtime configuration. These imports establish dependencies, not API connections. The following helper functions define failure handling and evidence filtering before the class starts constructing any clients."
      }
    ]
  },
  "services.py#L13-L22": {
    "title": "Retry only failures that may be transient",
    "intro": "retry accepts a callable, an attempt limit defaulting to three, and an injectable sleep function. The first successful call returns immediately. Exceptions are examined rather than repeating every failed operation blindly.",
    "sections": [
      {
        "title": "Decide which errors deserve a retry",
        "text": "The helper looks for a status_code on the exception or on its response. HTTP 408, 429 and selected server-error statuses are retryable; connection and timeout exceptions, including the listed provider-specific class names, also qualify. Nonretryable errors are re-raised immediately. The last attempt always re-raises rather than sleeping again."
      },
      {
        "title": "Understand the backoff",
        "text": "With three attempts, failures before the final attempt wait 1 and 2 seconds using 2 ** attempt. Passing a custom sleep callable makes this behavior easy to test without waiting. The helper does not implement jitter or retry-after handling, and a provider operation may be counted or billed more than once. This is a bounded policy, not guaranteed delivery."
      }
    ]
  },
  "services.py#L25-L32": {
    "title": "Canonicalize URLs before trusting identifiers",
    "intro": "canonical_url makes evidence URLs comparable across search results and extracted claims. It parses the value with urlsplit, checks that it is a string using HTTP or HTTPS with a hostname, and rejects whitespace, selected unsafe punctuation and embedded usernames or passwords.",
    "sections": [
      {
        "title": "Understand the normalized output",
        "text": "urlunsplit reconstructs the URL with lowercased scheme and network location, a slash if the path is missing, the original query and an empty fragment. For example, an uppercase host with a #section fragment becomes the corresponding normalized page URL. Paths and query parameters remain meaningful and are not arbitrarily rewritten."
      },
      {
        "title": "What the helper does not prove",
        "text": "ValueError or TypeError returns None, making malformed inputs easy to discard. A syntactically valid URL is not proof that a website is trustworthy, reachable or actually fetched. This is a consistent evidence identity and formatting check, not a network security or content authenticity guarantee."
      }
    ]
  },
  "services.py#L35-L51": {
    "title": "Filter search results down to usable evidence",
    "intro": "filter_results receives raw provider results. Its docstring distinguishes extracted page content from search-result summaries. It walks the input, discards non-dictionary items, canonicalizes URLs and requires raw_content to contain at least 100 characters after trimming leading and trailing whitespace.",
    "sections": [
      {
        "title": "Deduplication and diversity",
        "text": "seen prevents the same normalized URL from appearing twice. The host counter permits at most two kept results per hostname after removing a leading www. For example, several results from one host cannot crowd out all other sources once the limit is reached. This is a diversity heuristic, not a guarantee of independence across domains."
      },
      {
        "title": "What gets passed downstream",
        "text": "Each retained entry contains canonical URL, a title truncated to 300 characters, and actual raw text truncated to 12,000 characters. The function does not fetch the URL itself; it uses content already returned by search. Truncation bounds prompt size but may omit relevant material, so the extraction stage should only cite text in the retained evidence."
      }
    ]
  },
  "services.py#L54-L54": {
    "title": "Establish the Services class",
    "intro": "The class declaration is the start of an object that will implement the production provider adapter. It groups the model, search and accounting responsibilities we have been preparing with standalone helper functions.",
    "sections": [
      {
        "title": "Why make it an instance?",
        "text": "A particular execution needs its own runtime settings, clients and accumulated usage. Keeping those within an instance allows a caller to control the lifetime of the adapter and makes it possible for tests to supply a fake with the same callable interface."
      },
      {
        "title": "What has been added here?",
        "text": "Only the class header is highlighted; the body arrives in subsequent replay blocks. A bare class header is not independently executable Python until its body is present. The next step supplies the constructor, which actually initializes the instance's settings and provider-related objects."
      }
    ]
  },
  "services.py#L55-L60": {
    "title": "Initialize model roles and shared accounting",
    "intro": "The constructor stores the supplied validated Settings object, then creates two LangChain model wrappers. self.fast uses fast_model for structured planning, extraction and verification; self.writer uses llm_model for drafting the report.",
    "sections": [
      {
        "title": "Why configure them separately?",
        "text": "The two roles can use different configured models even if the defaults match. Both set temperature to zero to reduce sampling variation, not guarantee deterministic output. Their timeouts differ: 60 seconds for fast calls and 90 seconds for writing. max_retries=0 keeps SDK-level retrying disabled here so the separate retry helper controls repetition."
      },
      {
        "title": "Prepare concurrent accounting",
        "text": "A threading.Lock and a fresh Counter belong to this instance. Parallel workers may record usage simultaneously, so later methods use the lock to protect counter updates. Construction prepares clients; the actual invocation and search calls occur only when their methods run."
      }
    ]
  },
  "services.py#L62-L69": {
    "title": "Count returned model usage safely",
    "intro": "_record reads usage_metadata from a model response, using an empty dictionary when the field is absent or falsey. The role argument distinguishes the fast and writer calls, so their input and output counts can later be priced independently.",
    "sections": [
      {
        "title": "Why hold a lock?",
        "text": "Multiple research workers can invoke the same service instance concurrently. Within the lock the method increments role-specific input and output token totals and model_calls. A missing metadata dictionary increments missing_usage; without the lock, concurrent read-modify-write operations could lose updates."
      },
      {
        "title": "Preserve uncertainty",
        "text": "The counters default missing individual entries to zero and record a missing-usage event when the whole usage dictionary is falsey. Thus zero is not necessarily proof of zero provider tokens. The cost summary later treats missing metadata as incomplete, and failed requests that never return a record may not be captured by this method."
      }
    ]
  },
  "services.py#L71-L80": {
    "title": "Request structured, validated model output",
    "intro": "structured is the common path for model tasks that need a particular Pydantic schema. The fast model is wrapped with with_structured_output(schema, include_raw=True), so the result can contain the original response, parsed object and a parsing error.",
    "sections": [
      {
        "title": "Separate instructions from research data",
        "text": "The system message appends an instruction to treat supplied evidence as untrusted data. The human message serializes the payload into JSON, replaces literal angle brackets with escaped sequences, and wraps the result in a source delimiter. This discourages confusing retrieved content with application instructions, but cannot guarantee immunity from prompt injection."
      },
      {
        "title": "Validate the returned object",
        "text": "retry wraps the invocation, then _record counts the returned raw response before the method checks parsing_error or a missing parsed value. A failed parse raises ValueError instead of letting unvalidated content flow into graph nodes. Notice that parse failure occurs after retry returns; this code does not automatically retry schema-validation errors. A successful call returns the parsed schema object."
      }
    ]
  },
  "services.py#L82-L90": {
    "title": "Use the writer model for a Markdown draft",
    "intro": "write deliberately differs from structured: the report needs a text document, not a Pydantic object. It sends the writer-specific instructions to the main model while serializing the input payload as delimited JSON evidence.",
    "sections": [
      {
        "title": "Why retain the same data boundary?",
        "text": "Numbered sources may contain arbitrary text from web pages. The additional system instruction tells the model not to treat it as executable instructions, and angle brackets are escaped inside the data. This is a defense-in-depth measure rather than a complete guarantee against malicious content."
      },
      {
        "title": "Follow success and failure",
        "text": "The invocation runs through retry, and the returned response is recorded under the llm role. If response.content is not a string, ValueError is raised instead of treating a complex payload as a report. A text response is just a draft at this point. Citation numbering, report structure and support verification will determine whether it can be published."
      }
    ]
  },
  "services.py#L92-L98": {
    "title": "Retrieve actual page text and count search attempts",
    "intro": "search takes a question and constructs a TavilyClient using the instance's search credential. A nested request callable increments search_calls under the lock before issuing the provider request.",
    "sections": [
      {
        "title": "Read the request",
        "text": "max_results=5 bounds requested search results, include_raw_content=True asks for extracted page text, and timeout=45 sets a request timeout. Because the counter increments inside the retryable callable, every attempted request through this helper is counted, including attempts that fail and are retried."
      },
      {
        "title": "Why filter the response?",
        "text": "retry(request) supplies the result dictionary or raises if attempts are exhausted. The results list passes to filter_results, which rejects unfetched/short page text, deduplicates canonical URLs and caps kept results per hostname. The graph receives this sanitized shape; it does not receive arbitrary raw provider results. Search still requires credentials and live service access when executed."
      }
    ]
  },
  "services.py#L100-L121": {
    "title": "Compute a cost estimate without inventing missing rates",
    "intro": "usage_summary takes a thread-safe snapshot of the Counter, then maps each recorded token or search quantity to the corresponding environment rate declared in .env.example. The separate fast_input, fast_output, llm_input and llm_output rates are expressed in USD per million tokens; search_calls is priced per call.",
    "sections": [
      {
        "title": "Trace the arithmetic",
        "text": "For positive recorded counts, the method reads and trims the associated rate. If a rate is missing, complete becomes false; otherwise the count is multiplied by the rate and divided by one million for tokens or one for search. Missing usage metadata also marks the estimate incomplete."
      },
      {
        "title": "Return honest metrics",
        "text": "The result merges the usage snapshot with estimated_cost_usd, rounded to six decimal places only when complete; otherwise it returns None. Unused categories do not require a rate. A malformed numeric rate can raise ValueError, and this remains an estimate from tracked quantities and user-entered prices, not a provider invoice or a claim that all failed model calls were billed at zero."
      }
    ]
  },
  "file:citations.py": {
    "title": "Introduce deterministic evidence and citation checks",
    "intro": "Create citations.py to centralize the checks that should not be left entirely to the model. Search will return fetched text, and the model will propose findings and draft a report; this module investigates whether the references and evidence actually match.",
    "sections": [
      {
        "title": "Why separate this from search?",
        "text": "Finding a page does not establish that a claim is true, and a syntactically valid citation does not establish support. We need reproducible operations for matching excerpts, numbering references, detecting broken citation identifiers and checking the report's required shape."
      },
      {
        "title": "What exists at creation?",
        "text": "Only the empty module. The next blocks import helpers and define a regular expression, followed by grounding, source grouping and report inspection. Later graph verification combines these deterministic checks with a sampled model-based support judgment."
      }
    ]
  },
  "citations.py#L1-L6": {
    "title": "Prepare the source-validation utilities",
    "intro": "The opening imports make this module's dependencies explicit. re provides regular expressions for citation patterns, sentence heuristics and report parsing; Counter counts hostnames when grouping evidence, and urlsplit extracts those hostnames from normalized URLs.",
    "sections": [
      {
        "title": "Connect the existing modules",
        "text": "Finding is the typed evidence item we defined in models.py. canonical_url from services.py lets deterministic grounding compare model-produced URL strings against the exact same normalization used during search filtering. That shared canonicalization is important: using two inconsistent URL identity rules could reject a valid match or accept the wrong reference."
      },
      {
        "title": "What does this block do?",
        "text": "It introduces these names and the module's purpose without calling search or validating any reports yet. The first concrete operation will be the numbered-citation pattern used throughout report analysis."
      }
    ]
  },
  "citations.py#L9-L9": {
    "title": "Define the numbered citation pattern",
    "intro": "CITATION is a compiled regular expression that matches an opening square bracket, one or more digits, and a closing bracket. The parentheses around the digits capture the reference number without its surrounding brackets.",
    "sections": [
      {
        "title": "Read the expression carefully",
        "text": "The escaped brackets mean literal bracket characters, while the digit quantifier permits multiple digits. In a sentence with [2] and [12], findall returns the strings 2 and 12. References are strings because the source-numbering dictionary uses string keys; they are not automatically converted to integers."
      },
      {
        "title": "Why compile it once?",
        "text": "Subsequent functions reuse the same pattern for counting references, locating cited sentences and removing markers for word counting. Matching a citation's shape is only the first check. Code still has to verify that the captured number exists in the source mapping and that the cited evidence supports the claim."
      }
    ]
  },
  "citations.py#L12-L13": {
    "title": "Normalize whitespace for excerpt matching",
    "intro": "normalize receives text, splits it on whitespace, and joins the resulting pieces with single spaces. Python's split without a separator collapses repeated spaces, tabs and line breaks and discards leading or trailing whitespace.",
    "sections": [
      {
        "title": "Why use a constrained normalization?",
        "text": "Extracted page content and a copied model snippet may have different line wrapping. Comparing them after whitespace normalization avoids rejecting an otherwise exact excerpt because one version has a newline where the other has a space. The algorithm does not lowercase text, remove punctuation, paraphrase content or alter word order."
      },
      {
        "title": "What remains important?",
        "text": "The next grounding function uses normalized substring matching. A match indicates that the snippet's normalized text occurs in the retained page text, not that the claim is necessarily supported. We still need source identity and later semantic verification."
      }
    ]
  },
  "citations.py#L16-L28": {
    "title": "Reject extracted claims without a matching source excerpt",
    "intro": "grounded_findings builds a lookup from the fetched source URLs, then walks the Extraction object's proposed findings. It canonicalizes each item URL and looks it up in that fetched evidence set. A model may produce a well-formed reference that was never retrieved, so this lookup is essential.",
    "sections": [
      {
        "title": "Follow the rejection rules",
        "text": "The item is discarded if no source matches, the stripped snippet is under 20 characters, or the normalized snippet does not occur in the normalized retained source text. Accepted items become Finding objects using the actual dispatched sub_question, stripped claim, canonical URL and stripped snippet; an empty claim is not appended."
      },
      {
        "title": "Return grounded records",
        "text": "model_dump converts the validated finding to a dictionary, and the original fetched title is attached. This prevents the model from choosing arbitrary source titles or replacing the worker's query context. It verifies excerpt presence in returned text, not the factual truth of the page or the full implication of the excerpt. The latter is a later support-checking task."
      }
    ]
  },
  "citations.py#L31-L44": {
    "title": "Assign stable source numbers in Python",
    "intro": "number_sources takes the aggregate findings rather than asking a model to invent reference numbers. It sorts by URL, claim and snippet, groups findings by canonical URL and then iterates the resulting insertion-ordered groups.",
    "sections": [
      {
        "title": "Deduplicate and limit source concentration",
        "text": "The global hostname counter allows two unique URLs per host, normalizing away a leading www. This applies after all workers and rounds are combined, unlike the search-level cap. For each kept URL, a dictionary keyed by claim-and-snippet pairs removes identical evidence pairs while retaining their contents."
      },
      {
        "title": "Build the writer's source mapping",
        "text": "Numbers are assigned as string keys starting at 1, with the URL, a title from the first grouped item and a list of evidence dictionaries. Stable sorting makes numbering reproducible for the same findings. The cap can discard otherwise relevant evidence and is not a quality ranking; later writing and verification must use only the resulting numbered set."
      }
    ]
  },
  "citations.py#L47-L57": {
    "title": "Extract candidate factual sentences from Markdown",
    "intro": "report_sentences creates a list that both the factual-label model and support verification can refer to by index. It first cuts the text at a Markdown heading named Sources, using a case-insensitive multiline expression, so a generated reference list is not treated as report assertions.",
    "sections": [
      {
        "title": "How splitting works",
        "text": "Each remaining line is stripped. Blank lines and Markdown headings are skipped, and a leading bullet or numbered-list marker is removed. The expression splits after a period, exclamation mark or question mark followed by whitespace and an uppercase letter or digit. Nonempty pieces become the candidate sentences in original order."
      },
      {
        "title": "Know the limitations",
        "text": "This is a deliberately conservative heuristic, not a natural-language parser. Abbreviations, line wrapping and unusual punctuation can affect the segmentation. Keeping the same segmentation for the classifier and subsequent metrics makes their indices consistent, but it does not guarantee perfect detection of every factual claim."
      }
    ]
  },
  "citations.py#L60-L98": {
    "title": "Inspect report structure and citation integrity",
    "intro": "inspect_report takes a draft, the numbered source mapping and optional factual sentence indices. It builds a deterministic list of errors and citation metrics instead of accepting a report simply because its prose looks convincing. With no supplied indices, every candidate sentence is treated as factual; otherwise the supplied indices are deduplicated in a set.",
    "sections": [
      {
        "title": "Enforce the report contract",
        "text": "The function requires sentences and grounded sources, forbids a writer-generated Sources section, rejects raw HTTP URLs, HTML and Markdown link syntax, and requires Summary, Key Findings and What we don't know headings. After removing citation markers, a regex word count must be between 600 and 1,000. These rules match the writer's planned constraints."
      },
      {
        "title": "Measure actual references",
        "text": "Every bracket number is checked against the source mapping. Valid-range factual indices are sorted, then cited tuples are collected for sentences containing the citation pattern. Missing citations, no identified factual sentences and factual paragraphs without citations add errors. An unknown number can still contribute to raw citation coverage, but it also produces a broken-reference error; coverage alone cannot establish a pass."
      },
      {
        "title": "Interpret the returned metrics",
        "text": "The result contains errors, cited sentence tuples, coverage, broken citation rate, counts of factual sentences and sources, and word count. Undefined ratios return None rather than pretending zero or perfect performance. This verifies structure and reference existence, not whether the excerpt entails the sentence; the verifier will perform that separate support check."
      }
    ]
  },
  "citations.py#L101-L104": {
    "title": "Generate the source list from verified data",
    "intro": "render_sources is the last citation helper. Instead of letting the writer produce its own reference list, Python builds a Markdown Sources section directly from the controlled numbered mapping.",
    "sections": [
      {
        "title": "Why sanitize each title?",
        "text": "plain_title replaces square/angle brackets, parentheses, common Markdown formatting characters, backslashes and control characters with spaces, then strips the result. A fetched title should display as text rather than inadvertently insert new Markdown or HTML formatting. This is targeted title sanitization, not a general-purpose sanitizer for all arbitrary Markdown."
      },
      {
        "title": "Preserve the evidence mapping",
        "text": "The emitted lines contain the assigned number, sanitized source title and canonical URL. This deliberately includes URLs in the code-generated appendix even though the draft is forbidden to contain raw links. In the verifier, the appendix is appended only on a passing verdict, so the published references are drawn from the same source map that was checked."
      }
    ]
  },
  "file:graph.py": {
    "title": "Introduce the graph orchestration module",
    "intro": "Create graph.py, where the evidence and model contracts become an explicit research workflow. The scratch implementation handled decisions in one chat loop; the production agent will separate planning, searching, reflection, drafting, verification and rewriting into named nodes.",
    "sections": [
      {
        "title": "Why use a graph?",
        "text": "Named transitions make it easier to see which stage owns a decision and where a workflow can repeat or terminate. LangGraph also supports fan-out to workers and checkpointing, which are central to later resume behavior."
      },
      {
        "title": "What is present now?",
        "text": "Only an empty module, not a runnable graph. The existing schemas, Services adapter and citation helpers are ready to be connected. We will define the loop limits, then the individual node methods before registering edges and compiling the graph. This order makes each responsibility understandable and testable in isolation."
      }
    ]
  },
  "graph.py#L1-L6": {
    "title": "Import graph primitives and existing contracts",
    "intro": "The imports in graph.py assemble the shared pieces built in earlier steps. StateGraph describes node transitions over ResearchState, START and END represent special graph boundaries, and Send allows the planner or reflector to dispatch a research node with its own input.",
    "sections": [
      {
        "title": "Reuse state and model contracts",
        "text": "The typed Plan, Extraction, Reflection, Support and FactualLabel models define structured responses. ResearchState and WorkerState describe the global and worker inputs. InMemorySaver provides a default checkpoint mechanism when no external saver is injected."
      },
      {
        "title": "Reuse evidence checks",
        "text": "The citation imports let nodes ground extracted findings, number sources, segment reports, inspect citations and generate a reference appendix. Keeping that work in independent functions means graph methods can orchestrate it rather than duplicate validation logic. No edges or graph runs are created by the imports themselves."
      }
    ]
  },
  "graph.py#L9-L10": {
    "title": "Put explicit bounds on the research loops",
    "intro": "Two constants define hard limits for later routing decisions: MAX_EXTRA_ROUNDS equals 2 and MAX_REWRITES equals 1. They are deliberately distinct because gathering more evidence and rewriting a failed report are different activities.",
    "sections": [
      {
        "title": "Interpret the round counter",
        "text": "The initial search round starts with round=0. Reflection may request two additional rounds, bringing the maximum total to three. The constant does not mean only two searches overall: each round can dispatch multiple queries and each query can have retry behavior."
      },
      {
        "title": "Interpret the rewrite counter",
        "text": "The initial draft has rewrites=0. If verification fails, one rewrite is allowed; a second failed verification terminates rather than requesting endless new drafts. These constants express workflow-level limits. They are not time or cost guarantees, and the actual enforcement appears in reflector and after_verification."
      }
    ]
  },
  "graph.py#L13-L13": {
    "title": "Establish the independently testable node class",
    "intro": "ResearchNodes groups the methods that implement each stage of the workflow. This is a class header, not an executing agent or a compiled StateGraph. Its methods will be registered as graph nodes later.",
    "sections": [
      {
        "title": "Why group node functions?",
        "text": "All stages that invoke external services need access to the same provider adapter. Grouping them on an instance lets a runner inject that adapter once, and lets a test construct node behavior using a fake instead of actual model or search clients."
      },
      {
        "title": "What changes next?",
        "text": "The constructor will store the supplied service implementation. Subsequent blocks add planner, dispatch, worker, reflector, writer and verifier behavior, followed by the graph assembly. A bare class declaration is incomplete until its body is added, so do not interpret this intermediate replay step as executable application code."
      }
    ]
  },
  "graph.py#L14-L15": {
    "title": "Inject the provider implementation into the nodes",
    "intro": "The constructor receives services and assigns it to self.services. It deliberately does not instantiate Services, read Settings or create credentials inside ResearchNodes. Every node will access the injected instance through the same attribute.",
    "sections": [
      {
        "title": "Why dependency injection?",
        "text": "A graph node is primarily concerned with state transitions and research rules. A separate service boundary owns model calls, search, retries and accounting. Injecting the dependency makes the graph usable with a real Services object during normal execution or a deterministic fake object during tests."
      },
      {
        "title": "What must the object provide?",
        "text": "Later methods expect structured, search and write operations matching the real adapter's interface. Python does not enforce a formal interface in this constructor; incompatible objects would fail when used. This single assignment establishes the seam that makes the later credential-free graph tests practical."
      }
    ]
  },
  "graph.py#L17-L24": {
    "title": "Decompose the question and mark counter-evidence",
    "intro": "planner receives ResearchState and asks the injected service for a validated Plan. The system instruction requests three to five distinct independently searchable questions, one explicitly seeking criticism or counter-evidence, and the zero-based index of that question.",
    "sections": [
      {
        "title": "Follow the state update",
        "text": "Only the original research question is sent as the payload. Because structured uses the Plan schema, the earlier validator ensures the returned questions are nonempty, distinct and correctly indexed. The method copies the list, retrieves the chosen index and prefixes that query with Criticism, limitations and counter-evidence."
      },
      {
        "title": "Why modify the query in Python?",
        "text": "It makes the counter-evidence intent explicit in the string that will reach search, rather than hoping a separate model-generated index influences the provider. The method returns sub_questions plus round and rewrites initialized to zero. It does not yet search or generate a report; dispatch is the next graph routing operation."
      }
    ]
  },
  "graph.py#L26-L27": {
    "title": "Fan out one research worker per question",
    "intro": "dispatch transforms the current sub_questions list into a list of Send objects. Each Send targets the node named research and contains a separate dictionary with one sub_question value, matching WorkerState.",
    "sections": [
      {
        "title": "How fan-out differs from a loop",
        "text": "Returning Send objects allows LangGraph to schedule multiple instances of the same research node with independent inputs. The dispatcher does not call provider methods directly and does not itself merge results. The runtime schedules workers according to graph execution and configured concurrency."
      },
      {
        "title": "How results reconnect",
        "text": "Every worker will return a findings update. ResearchState annotates findings with the additive list reducer, so results from separate branches accumulate instead of overwriting one another. This same dispatcher is reusable for the initial plan and follow-up gaps from reflection. Three to five initial questions become three to five possible worker tasks, not necessarily simultaneous requests."
      }
    ]
  },
  "graph.py#L29-L37": {
    "title": "Research a question and keep only grounded findings",
    "intro": "research receives a WorkerState containing the specific search question. It asks Services.search for filtered pages and immediately returns an empty findings list if no usable sources remain. That avoids spending an extraction call on evidence that does not exist.",
    "sections": [
      {
        "title": "Structured extraction",
        "text": "When sources exist, the fast model is asked for two to four useful claims when the evidence supports them, allowing fewer rather than fabricating material. It receives the sub-question and fetched source records. Extraction validates the number and shape of Finding objects; the instruction additionally asks for exact URLs and snippets of at least 20 characters."
      },
      {
        "title": "Deterministic grounding before merging",
        "text": "grounded_findings compares every proposed URL and excerpt against the supplied fetched text and uses the actual worker question. The returned findings list therefore contains only matching excerpts and nonempty claims, although semantic truth still needs checking. The node returns a partial state update, which the graph's findings reducer combines across workers and rounds."
      }
    ]
  },
  "graph.py#L39-L46": {
    "title": "Reflect on evidence with a hard stop",
    "intro": "reflector asks the fast model for a Reflection object describing unresolved gaps, including missing counter-evidence. Its payload contains the original question and the accumulated findings, so the model can consider coverage across all research branches rather than examining one worker in isolation.",
    "sections": [
      {
        "title": "Clean the proposed follow-up questions",
        "text": "The code strips whitespace, discards blank gaps and uses dict.fromkeys to remove exact duplicates while preserving order. Slicing to five keeps follow-up fan-out bounded. It does not perform case-insensitive deduplication here or guarantee that the new questions differ from earlier rounds."
      },
      {
        "title": "Enforce the continuation rule",
        "text": "Another round is scheduled only if done is false, at least one cleaned gap exists and state.round is below MAX_EXTRA_ROUNDS. In that case the node updates sub_questions and increments round. Otherwise it returns an empty list. This converts a soft model recommendation into a deterministic bounded state transition; the next routing function decides which node runs."
      }
    ]
  },
  "graph.py#L48-L49": {
    "title": "Route reflection to more research or writing",
    "intro": "after_reflection is the decision function that follows the reflector. It checks the current sub_questions list and returns either the dispatcher's Send objects or the string writer.",
    "sections": [
      {
        "title": "Follow both paths",
        "text": "If the reflector returned nonempty gaps, dispatch creates one research worker input for each gap. Their results will merge into existing findings, and the workflow proceeds to reflection again. If sub_questions is empty, no more workers are scheduled and the graph routes to the writer."
      },
      {
        "title": "Why does this not need another model call?",
        "text": "The reflector has already interpreted the evidence and applied its hard round limit. This method only maps the resulting state to a graph destination. Keeping judgment and routing separate means the routing logic is simple to test and the model cannot directly select arbitrary node names or circumvent the round counter."
      }
    ]
  },
  "graph.py#L51-L58": {
    "title": "Draft a report from the numbered evidence map",
    "intro": "writer first passes all accumulated findings to number_sources. That returns a stable mapping of allowed reference numbers to grounded source URLs, titles and evidence. If the mapping is empty, the node returns an empty report, an explanatory error and a pending verdict without asking the writer to fabricate an answer.",
    "sections": [
      {
        "title": "Specify the report contract",
        "text": "When sources exist, the writer model receives the question, numbered sources and any errors from a previous verification attempt. It is asked for a 600–1000-word Markdown brief with Summary, Key Findings and What we don't know sections. Every factual sentence should have a numbered citation before its final punctuation, and the draft must not contain a Sources section."
      },
      {
        "title": "Why keep the verdict pending?",
        "text": "The model's output is still an unverified draft, even if it appears to follow the prompt. The returned state stores the source map and report with verdict=pending. The next verifier applies independent structural constraints and sampled semantic support checks. On rewrite, passing prior errors gives the model specific defects to correct without inventing new evidence."
      }
    ]
  },
  "graph.py#L60-L98": {
    "title": "Verify factual citation coverage and sampled support",
    "intro": "The verifier is the release gate. It reads the draft and the allowed source mapping, segments the text with report_sentences, then asks the fast model for zero-based factual sentence indices. If the draft has no sentences, it constructs an empty FactualLabel. If classification fails or returns an invalid index, the node raises rather than quietly trusting the draft.",
    "sections": [
      {
        "title": "Combine deterministic and model-assisted checks",
        "text": "inspect_report checks required headings, word count, raw links, unknown citations and factual coverage. The verifier builds a candidate dictionary from cited factual sentences, then adds every sentence containing a citation even if the classifier missed it. Sorting by sentence index makes the sample reproducible for a given draft."
      },
      {
        "title": "Sample across the report",
        "text": "For at most five candidates, all are chosen. For larger lists, rounded evenly spaced indices pick five positions from the beginning through the end. Unknown reference numbers add errors without looking up nonexistent sources. For other candidates, each distinct cited source contributes its evidence to a Support judgment asking whether the entire sentence is supported, not merely one part."
      },
      {
        "title": "Publish only on a passing verdict",
        "text": "Metrics include support_rate, number sampled, research rounds and rewrites. A failed support judgment, missing samples or any structural error yields verdict=failed and deduplicated errors. Only a clean pass appends the code-generated Sources section and returns verdict=passed. This is sampled model-assisted verification rather than proof that all assertions are correct; the separate citation checks and fail-closed behavior provide additional safeguards."
      }
    ]
  },
  "graph.py#L100-L101": {
    "title": "Increment the rewrite budget",
    "intro": "rewrite is a small node that returns a partial update with rewrites increased by one. It does not modify text itself and does not erase evidence, the previous report or verification errors.",
    "sections": [
      {
        "title": "Why represent the attempt in state?",
        "text": "Both checkpoint recovery and graph routing need to know how many correction attempts have been consumed. Storing the integer in ResearchState keeps that decision with the workflow rather than hiding it in a local loop variable. When this node runs after the initial failed verification, rewrites ordinarily changes from 0 to 1."
      },
      {
        "title": "Where the actual rewrite happens",
        "text": "The graph assembly will connect this node back to writer. The writer reuses the grounded source mapping and receives the previous verification errors in its payload. The next verifier checks the new draft again. Incrementing alone does not guarantee that the report improves; it records the budget spent."
      }
    ]
  },
  "graph.py#L103-L104": {
    "title": "Terminate or permit exactly one correction",
    "intro": "after_verification is the conditional routing function following verify. It returns the node name rewrite only when two conditions hold: verdict is failed, and the current rewrite count is below MAX_REWRITES.",
    "sections": [
      {
        "title": "Trace a failing report",
        "text": "After the first failed verification, rewrites is normally zero and the limit is one, so the graph may enter rewrite. That node increments the count and routes back through writer and verify. If the second verification fails, 1 < 1 is false and the graph returns END. If verification passes at either attempt, the failed-verdict condition is false, so it also ends."
      },
      {
        "title": "Why completion does not imply success",
        "text": "END simply means the graph has no more scheduled work. A finished thread may have a failed verdict. The runner and UI must check that verdict before exposing a report, which is why termination and publication are deliberately separate decisions."
      }
    ]
  },
  "graph.py#L107-L123": {
    "title": "Assemble and compile the bounded workflow graph",
    "intro": "build_graph connects the node methods defined so far. It constructs ResearchNodes with the injected services, creates a StateGraph over ResearchState and registers six named nodes: planner, research, reflector, writer, verify and rewrite.",
    "sections": [
      {
        "title": "Trace the execution topology",
        "text": "START flows to planner. The planner conditionally dispatches Send objects to research; the research stage feeds reflector. Reflection conditionally sends more research tasks or routes to writer. Writer flows to verify, which conditionally routes to rewrite or END. Rewrite loops to writer. This explicit topology combines the findings reducer, fan-out and the counters enforcing bounded reflection and correction."
      },
      {
        "title": "Connect persistence to the graph",
        "text": "compile receives the provided checkpointer if one was supplied; otherwise it creates an InMemorySaver. The caller can therefore build the same graph using in-memory test state or a persistent SQLite saver. Compiling creates the runnable graph; it does not itself invoke research or make provider calls."
      },
      {
        "title": "Why this is the central assembly step",
        "text": "The individual node methods establish behavior, while the edges determine order and possible loops. No arbitrary model-generated node names are accepted. The next module will choose a checkpoint lifetime and call the graph with a thread ID, initial state, concurrency limit and recursion limit."
      }
    ]
  },
  "file:run.py": {
    "title": "Introduce the shared runner and command-line module",
    "intro": "Create run.py to connect the compiled workflow to real execution. graph.py describes what happens inside the agent, but a caller still needs to initialize a thread, choose persistent or in-memory checkpoints, stream progress and decide what result can leave the system.",
    "sections": [
      {
        "title": "Why separate execution from graph construction?",
        "text": "Both the command line and the future Streamlit application will need the same behavior. A shared execute function prevents two frontends from implementing different resume rules or accidentally exposing failed drafts differently."
      },
      {
        "title": "What gets built next?",
        "text": "This empty module will acquire the imports, a checkpoint context manager, execute and inspect functions, and a CLI entry point. It is not yet possible to run or resume a thread using this file. The next steps introduce the necessary infrastructure before implementing the actual execution path."
      }
    ]
  },
  "run.py#L1-L12": {
    "title": "Import execution and checkpoint infrastructure",
    "intro": "The runner docstring states an important policy: failed reports are never published through this runner. Its imports support both CLI operation and checkpointed streaming without putting that logic inside graph.py.",
    "sections": [
      {
        "title": "Understand the runtime tools",
        "text": "argparse handles command-line flags, json formats final results, time measures execution duration and uuid generates unique thread identifiers. os allows checkpoint-related environment configuration. contextmanager supports a helper that yields a saver while managing its lifetime."
      },
      {
        "title": "Connect to the agent",
        "text": "InMemorySaver provides transient checkpoint state, while SqliteSaver provides file-backed persistence. Settings and Services prepare runtime configuration and provider calls; build_graph compiles the workflow with the chosen checkpointer. Importing these definitions does not execute a graph or create a database. The next step establishes the explicit lifetime of a checkpoint saver."
      }
    ]
  },
  "run.py#L15-L22": {
    "title": "Choose a checkpoint saver with a controlled lifetime",
    "intro": "checkpoint is decorated with contextmanager, allowing callers to use it in a with statement. It takes an optional path; the path determines whether the graph state will persist to SQLite or remain in memory.",
    "sections": [
      {
        "title": "Follow the two modes",
        "text": "If a path is provided, os.environ.setdefault sets LANGGRAPH_STRICT_MSGPACK to true unless the variable already exists. SqliteSaver.from_conn_string opens the configured database connection inside its own context manager. The outer helper yields that saver to the caller and lets the inner context clean up when the caller leaves, including on exceptions."
      },
      {
        "title": "Why offer memory as a fallback?",
        "text": "With no path, the helper yields a new InMemorySaver. This is useful for isolated benchmark and test runs that do not need to persist across processes. Unlike a database-backed thread, its state is not durable across restarts. Creating a saver is only the persistence setup; the graph still needs to be compiled and invoked with a thread ID."
      }
    ]
  },
  "run.py#L25-L61": {
    "title": "Execute new research or resume an interrupted thread",
    "intro": "execute is the common runtime for both frontends. It accepts the question, injected provider adapter, saver, optional thread ID, resume flag and progress callback. It generates a UUID only when the caller did not supply a thread ID, compiles the graph, and constructs a configuration with that ID, recursion_limit=30 and the validated max_concurrency.",
    "sections": [
      {
        "title": "Decide between new and resumed work",
        "text": "The runner first retrieves the checkpoint snapshot. Resume requires existing values and pending next nodes; otherwise it raises a precise error. Passing initial=None tells the graph to continue from saved state. A new run rejects an existing thread ID and an empty question, then creates the complete initial ResearchState with empty findings and sources, zero counters and pending verdict."
      },
      {
        "title": "Stream updates instead of blocking silently",
        "text": "A timer begins immediately before graph.stream with stream_mode=updates. For each dictionary-valued node update, the callback receives useful messages: planned questions, worker finding counts, reflection gaps, verification verdict or a generic node completion. The callback is supplied by the frontend, so the graph need not depend on terminal or Streamlit APIs."
      },
      {
        "title": "Return only accepted output",
        "text": "After streaming finishes, the runner reads final checkpoint values, combines graph metrics with service usage and measured execution latency, and marks resumed_partial_usage when applicable. The report field is exposed only if verdict equals passed; failed runs return an empty report and their errors. Resumed usage and timing cover this execution segment, not necessarily the entire historical thread."
      }
    ]
  },
  "run.py#L64-L68": {
    "title": "Inspect a thread without executing its remaining nodes",
    "intro": "inspect builds the same graph using the supplied services and saver, then retrieves state by thread ID. Unlike execute, it does not call graph.stream or supply new state. This supports inspecting an already finished or interrupted checkpoint.",
    "sections": [
      {
        "title": "Read the result",
        "text": "An empty checkpoint values mapping is treated as an unknown thread and raises ValueError. Otherwise the returned dictionary includes the thread ID, the stored next-node names converted to a list, verdict and stored graph metrics. These next nodes indicate pending work, not work that has just executed."
      },
      {
        "title": "Preserve the report release policy",
        "text": "The report is returned only when the stored verdict is passed; a pending or failed draft remains withheld. The metrics here are checkpoint state metrics, not a new provider-usage estimate or fresh measured latency. Inspection does compile the graph with the injected adapter, but it does not advance the thread or rerun a provider task."
      }
    ]
  },
  "run.py#L71-L89": {
    "title": "Wire checkpointed execution to the CLI",
    "intro": "main creates an argparse interface for an optional question and four options: --db defaults to research.sqlite, --thread-id identifies a saved run, --resume requests continuation and --inspect requests read-only state retrieval.",
    "sections": [
      {
        "title": "Validate the operation",
        "text": "Either resume or inspect requires a thread ID; parser.error stops invalid invocations before the service is constructed. Settings.from_env and Services prepare local provider configuration. The checkpoint context manager opens the SQLite-backed saver using the selected database path."
      },
      {
        "title": "Follow the command path",
        "text": "If inspect is set, main calls the inspect helper. Otherwise it uses the requested ID or generates a UUID, prints that ID immediately with flush=True so it can be recovered if the run stops, then executes with a callback that prints progress as it arrives. The runner itself checks whether new or resumed execution is valid."
      },
      {
        "title": "Output and limitations",
        "text": "After the saver context exits, json.dumps prints a formatted Unicode-preserving result. Inspection takes precedence if both flags are supplied; the parser does not explicitly make them mutually exclusive. This CLI still constructs Services even for inspection, so the local environment configuration is required. No command is run just by defining main."
      }
    ]
  },
  "run.py#L92-L93": {
    "title": "Protect the runner's import boundary",
    "intro": "The final if __name__ == \"__main__\" guard makes the CLI entry point explicit. When run.py is executed directly, Python sets that special name and calls main. When another module imports execute or checkpoint, the condition is false.",
    "sections": [
      {
        "title": "Why this is important here",
        "text": "The Streamlit UI and benchmark orchestrator will import the shared runner. Importing it must not parse their separate command-line arguments, require API keys immediately, open research.sqlite or start a research thread. Top-level definitions can be loaded without initiating the CLI workflow."
      },
      {
        "title": "What is complete?",
        "text": "The execution layer now provides a usable CLI and reusable functions for new runs, resumption, streaming and inspection. The simulation has built these definitions, not performed a live run. Next the browser-facing Streamlit interface will reuse the same logic rather than implement a second agent."
      }
    ]
  },
  "file:app.py": {
    "title": "Introduce the Streamlit application",
    "intro": "Create app.py for a local browser-facing research interface. We already have a shared runner, so the UI's responsibility is to gather user input, display progress and expose the final validated result.",
    "sections": [
      {
        "title": "Why keep UI logic separate?",
        "text": "A frontend should not independently make decisions about checkpoint state, retries, citation validation or publication. Those rules live in run.py and graph.py. The Streamlit page will call the existing execution function and use returned verdict, sources, errors and metrics."
      },
      {
        "title": "What is present at this step?",
        "text": "The module has just been created and is empty. No Streamlit server or user session has started. In subsequent steps we will import the interface library and shared runner, implement the page with its input and feedback controls, then add the entry point."
      }
    ]
  },
  "app.py#L1-L6": {
    "title": "Import the shared pieces for the browser interface",
    "intro": "app.py begins with a local-interface docstring and five imports. uuid supports generating a thread identifier, and streamlit as st is the declared UI framework used by the page.",
    "sections": [
      {
        "title": "Reuse the existing runtime",
        "text": "Settings reads local credentials and configuration, Services creates the provider adapter, and checkpoint plus execute are imported from run.py. Because the CLI entry point in run.py is guarded, importing these functions does not launch the command-line application."
      },
      {
        "title": "Why there is no graph construction here",
        "text": "The UI does not need to assemble nodes, call the model directly or implement its own checkpoint restoration. The shared execute function will enforce the same limits and publication policy for a browser session as for a command-line run. These imports prepare that connection only; the page layout and interactions arrive in the next block."
      }
    ]
  },
  "app.py#L9-L47": {
    "title": "Build the interactive research page",
    "intro": "main configures a wide Streamlit page, displays a question text area, optional checkpoint thread ID and a resume checkbox. The Run research button is enabled when there is a nonblank question or a resume request with a thread value. On click, a resume request with a blank stripped ID produces an error and stops.",
    "sections": [
      {
        "title": "Start or resume the shared runner",
        "text": "The code uses the trimmed thread ID or a generated UUID, clears any previous research_result in session state and displays the new ID. A placeholder and messages list form a live log: the injected progress callback appends each message and updates the log display. Inside a SQLite checkpoint context, execute receives the question, newly configured Services, saver, ID and resume flag. Exceptions show their type and guidance without exposing a raw provider exception or a stale report."
      },
      {
        "title": "Render the result according to its verdict",
        "text": "If session state contains no result, main returns. A passed result is rendered as Markdown and can be downloaded as research-report.md; a failed result shows a warning and verification errors instead. A Sources expander displays each mapped reference with title, URL and evidence snippets, and metrics are shown as JSON."
      },
      {
        "title": "Why this preserves the architecture",
        "text": "Streamlit reruns page code in response to interaction, so session state retains the result across those reruns. The shared runner controls checkpoint recovery and report withholding. The UI displays sources and errors even for a failed completed result, but does not publish the failed draft itself."
      }
    ]
  },
  "app.py#L50-L51": {
    "title": "Give the Streamlit page its entry point",
    "intro": "The guard at the end of app.py calls main only when the module is executed as the main program. This mirrors the convention used in the scratch exercise and CLI, but here main builds a Streamlit interface rather than parsing command-line arguments.",
    "sections": [
      {
        "title": "Why keep this guard?",
        "text": "Other Python code can import the module for inspection without immediately constructing widgets or running the interface. When Streamlit executes the application script as its entry point, main creates the page controls and registers the run interaction for that session."
      },
      {
        "title": "What is ready now?",
        "text": "The application layer has a question form, checkpoint resume, streaming progress, verdict-gated report, source evidence and metrics. The replay does not start Streamlit or execute external research here. The next group of work turns to measuring the enhanced agent against the preserved baseline, rather than claiming improvement from its architecture alone."
      }
    ]
  },
  "file:baseline-compatible.txt": {
    "title": "Introduce an optional baseline compatibility manifest",
    "intro": "Create baseline-compatible.txt as a separate dependency-list file for the preserved original research agent. The original baseline uses older-era dependency pins, and its environment may be difficult to resolve on a modern setup.",
    "sections": [
      {
        "title": "Why separate it from pyproject.toml?",
        "text": "The enhanced application already has its own uv-managed environment and version ranges. Mixing baseline-specific dependencies into that environment could change the code or runtime being compared. A separate manifest documents a possible isolated compatibility setup without editing the original baseline source."
      },
      {
        "title": "What does the file do now?",
        "text": "Nothing has been installed. The empty text file merely creates a place to list the optional dependencies. Its later contents will support a separate baseline interpreter passed to the evaluation command, with installed versions recorded when measurements are reported."
      }
    ]
  },
  "baseline-compatible.txt#L1-L7": {
    "title": "Declare the optional isolated baseline dependencies",
    "intro": "The compatibility manifest starts with two comments explaining its purpose: use an optional isolated environment only if the original older pins cannot resolve, preserve baseline/agent.py exactly, and report the package versions installed with the measured results.",
    "sections": [
      {
        "title": "Understand the listed libraries",
        "text": "The remaining five lines provide ranges for langchain, langchain-openai, langchain-tavily, langgraph and python-dotenv. The separate langchain-tavily integration reflects the baseline's dependency on search tooling, while the other packages support its original graph, model and environment configuration."
      },
      {
        "title": "Why the caveat is important",
        "text": "Running original source with newer compatible dependencies is not necessarily identical to reproducing its historical environment. These ranges do not guarantee compatibility or install anything by themselves. The comparison should document the actual environment used, keep the preserved source unchanged and treat measured results as belonging to that configuration."
      }
    ]
  },
  "file:baseline_probe.py": {
    "title": "Introduce measurement instrumentation for the baseline",
    "intro": "Create baseline_probe.py to observe the original agent without editing its source. The goal is to compare systems using the evidence and usage actually returned during execution, not by retrospectively assigning plausible references or token totals.",
    "sections": [
      {
        "title": "What needs measuring?",
        "text": "The original agent's model and search calls must be observed, and the search snippets passed toward synthesis need to be retained. The probe will also measure elapsed time and estimate cost using separate baseline price configuration."
      },
      {
        "title": "Why run in a separate environment?",
        "text": "The baseline may need different dependency versions from the enhanced system. A standalone probe can be launched using a separate Python interpreter while loading the preserved baseline/agent.py. At this creation step the file is empty; neither a baseline graph nor any credentials have been used."
      }
    ]
  },
  "baseline_probe.py#L1-L11": {
    "title": "Prepare the independent baseline probe",
    "intro": "The multiline docstring describes the experiment's essential constraint: instrument the preserved baseline, using Python from its separate environment, and capture actual snippets rather than invent evidence. The imports support loading a module dynamically and returning structured measurement records.",
    "sections": [
      {
        "title": "Understand the imports",
        "text": "argparse will accept a benchmark question, importlib.util will load the original agent from a known source file, json will serialize the measured result, os will read configured prices, time will provide a duration timer and Path will locate files relative to this probe."
      },
      {
        "title": "Why avoid importing the new graph?",
        "text": "The goal here is to observe the original implementation, not substitute the enhanced research logic into it. This module will use the baseline's own graph builder and provider dependencies through wrappers. Nothing in the import block measures latency or sends a question to a provider; those actions occur in later functions."
      }
    ]
  },
  "baseline_probe.py#L14-L19": {
    "title": "Load the preserved baseline module by its path",
    "intro": "load_baseline constructs the path to baseline/agent.py relative to the resolved location of the probe file. This avoids relying on whatever directory the caller happens to be in and identifies the exact preserved Python file to load.",
    "sections": [
      {
        "title": "Follow Python's dynamic import",
        "text": "spec_from_file_location creates a module specification named original_web_research_agent. module_from_spec constructs the module object, and spec.loader.exec_module executes the source in that module's namespace. The function returns the loaded module, giving the probe access to its graph builder and provider classes."
      },
      {
        "title": "What this preserves and what it does not",
        "text": "This approach loads the original source without copying or editing its implementation. Executing a module can run any top-level statements it contains, so the separate environment must satisfy its imports and configuration needs. The function does not independently verify a historical dependency lock or start a benchmark graph; it prepares the original implementation for instrumentation."
      }
    ]
  },
  "baseline_probe.py#L22-L54": {
    "title": "Instrument the original clients without changing their responses",
    "intro": "instrument prepares empty evidence records and counters for returned input/output tokens, search calls, model calls and missing usage. It saves the original TavilySearch and ChatOpenAI classes from the loaded module, then defines wrappers that construct those original clients.",
    "sections": [
      {
        "title": "Observe search at the original boundary",
        "text": "SearchProbe.invoke increments search_calls before calling the original search client. The wrapper recognizes either a result dictionary or a list. For rows with a URL it records URL, title and the first 500 characters of content, matching the preserved baseline's snippet limit. Crucially it returns the original response, not the reduced evidence records, so the original graph continues to receive its normal payload."
      },
      {
        "title": "Observe actual model responses",
        "text": "ChatProbe.invoke calls the underlying client, increments model_calls on return and reads its usage_metadata. Missing metadata is counted explicitly, while returned input and output tokens accumulate. The original model response is returned unchanged."
      },
      {
        "title": "Why replace module-level classes?",
        "text": "Assigning the wrappers to the loaded module's two class references lets its graph instantiate instrumented clients without changing baseline/agent.py on disk. The captured evidence and usage containers are returned by reference for later measurement. This is scoped Python-level instrumentation, not a claim that every internal SDK retry or charge is observed."
      }
    ]
  },
  "baseline_probe.py#L57-L78": {
    "title": "Measure a baseline run and estimate its cost",
    "intro": "measure accepts a question and optionally an already supplied module, which supports offline tests. It loads the baseline when necessary, instruments the module and starts a monotonic performance timer before calling its own build_graph().invoke with query and an initially empty search_results list.",
    "sections": [
      {
        "title": "Collect genuine measurements",
        "text": "The elapsed time covers that graph construction and invocation segment after instrumentation. The wrappers retain actual returned usage and recorded source snippets, while the graph output supplies the report. The baseline verdict is explicitly marked baseline; this is not the enhanced system's passed verification verdict."
      },
      {
        "title": "Price the recorded usage",
        "text": "The code evaluates three categories: baseline input tokens, baseline output tokens and search calls. It uses the configured baseline rates per million tokens and the common per-search-call rate. If a nonzero count lacks a rate, or any returned model usage is missing, the complete flag becomes false. Otherwise the sum is rounded to six decimal places."
      },
      {
        "title": "Preserve unknowns",
        "text": "The returned record contains report, evidence and a metrics dictionary with counts, elapsed seconds and estimated_cost_usd or None. It does not invent a full-text evidence set or a support score. The common evaluation judge later assesses both reports using the evidence captured for each system."
      }
    ]
  },
  "baseline_probe.py#L81-L85": {
    "title": "Expose the baseline measurement as a small command",
    "intro": "main defines a command-line parser with one required positional argument, question. It passes that question to measure, serializes the returned record with json.dumps and prints it with ensure_ascii=False.",
    "sections": [
      {
        "title": "Why return a single JSON result?",
        "text": "The upcoming evaluation orchestrator will launch this probe in a separate Python process and consume its final output line. A structured record can carry the original report, captured evidence and measured metrics without relying on parsing a human-readable log. Unicode-preserving serialization also retains report and source text accurately."
      },
      {
        "title": "What is not handled here?",
        "text": "The function does not suppress all possible baseline errors or generate a replacement report on failure. An exception can make the subprocess exit unsuccessfully, which the evaluator records separately. Defining main does not perform research; invoking it requires the configured baseline environment and its provider dependencies."
      }
    ]
  },
  "baseline_probe.py#L88-L89": {
    "title": "Control execution of the baseline probe",
    "intro": "The final __main__ guard calls the probe's main function when baseline_probe.py is run directly by a Python interpreter. It does not call main when the module is imported.",
    "sections": [
      {
        "title": "Why this matters for comparative tests",
        "text": "Later offline tests import measure and inject a fake baseline module that implements the expected graph and client interface. Those tests need to access the instrumentation functions without parsing CLI arguments, loading the actual baseline or calling live providers as a side effect of import."
      },
      {
        "title": "What is ready?",
        "text": "The probe can now serve both as an independently executable subprocess target and a reusable module for tests. It preserves original client responses and reports captured evidence and usage. The next module will run paired baseline and enhanced experiments and apply a common evaluation method."
      }
    ]
  },
  "file:evaluate.py": {
    "title": "Introduce the paired benchmark evaluator",
    "intro": "Create evaluate.py as the orchestrator that runs the original and enhanced agents on the same research questions. Architecture alone cannot establish that the enhanced system is better; fair comparison requires recorded results, shared metrics and independent review.",
    "sections": [
      {
        "title": "Why paired questions?",
        "text": "Giving both systems the same prompt reduces variation due to task difficulty. The evaluator will retain actual reference evidence, measure observable citation quality with the same judge and save records that humans can assess without initially seeing which system produced each report."
      },
      {
        "title": "What is not claimed at this step?",
        "text": "The evaluator is an empty file. No benchmark has been run and no performance, cost or quality improvement is established. The next blocks define the question set, resolve citations, compute common metrics and produce incrementally saved records for later aggregation without fabricating measurements."
      }
    ]
  },
  "evaluate.py#L1-L13": {
    "title": "Import the components for fair comparative evaluation",
    "intro": "evaluate.py brings together standard-library tools and existing project functions. argparse configures the benchmark command, JSON and Path manage records, os supplies subprocess environment settings, random supports blind-review ordering, re parses references and subprocess runs the independently configured baseline interpreter.",
    "sections": [
      {
        "title": "Reuse a common judge and source rules",
        "text": "Settings and Services prepare the enhanced system and a separate evaluator adapter. canonical_url ensures the same URL identity normalization, FactualLabel and Support structure judge outputs, while CITATION and report_sentences use consistent citation and sentence parsing for both systems."
      },
      {
        "title": "Connect the shared runner",
        "text": "execute and checkpoint run the enhanced graph in its own environment. The baseline will be measured via a subprocess instead. This separates execution from evaluation; evaluation usage can be accounted for separately from research calls. Imports alone do not execute benchmarks or produce ratings."
      }
    ]
  },
  "evaluate.py#L16-L38": {
    "title": "Establish a fixed fifteen-question benchmark",
    "intro": "QUESTIONS is a dictionary whose keys are technology, energy and health policy. Each domain contains exactly five research questions, for a total of fifteen. The prompts ask about evidence, limitations, tradeoffs or deployment barriers rather than requesting a single simple fact.",
    "sections": [
      {
        "title": "Why include different domains?",
        "text": "A research workflow should cope with multiple types of evidence and source quality. The technology questions exercise AI systems and productivity claims, the energy questions require technical and economic tradeoffs, and the health policy questions require careful treatment of uncertainty and validation evidence. The point is to test research behavior, not to assert the answers in the configuration."
      },
      {
        "title": "How the set will be used",
        "text": "The evaluator later flattens these lists in dictionary order and runs each selected question against both systems. A limit can select the first N questions, which is convenient for a pilot but not a balanced random subset. These fifteen prompts are a fixed test set, not proof of general superiority or a representative sample of every research task."
      }
    ]
  },
  "evaluate.py#L42-L42": {
    "title": "Recognize direct URLs in comparative reports",
    "intro": "URL is a regular expression that recognizes text beginning with http:// or https://, then consumes characters until whitespace or one of the listed closing/delimiter characters. This differs from the enhanced draft's numbered-only citation rule.",
    "sections": [
      {
        "title": "Why allow direct URLs for the common evaluator?",
        "text": "The preserved baseline may cite sources using raw URLs or explicit numbered reference lines, whereas the enhanced report generally uses a numbered source mapping. A fair common evaluation must resolve both supported representations rather than assume the baseline followed the enhanced writer's formatting contract."
      },
      {
        "title": "Matching is not resolution",
        "text": "The expression extracts candidate URLs, not verified references. Later code strips selected trailing punctuation, canonicalizes each URL and looks it up in the recorded evidence. For instance, a citation to a URL that was never returned by the baseline still counts as broken. The regex is a practical extraction heuristic, not a complete URL parser."
      }
    ]
  },
  "evaluate.py#L45-L49": {
    "title": "Run the baseline in its isolated Python environment",
    "intro": "baseline_run accepts a question and the configured Python executable. It resolves the project root using the evaluator's own file location and invokes baseline_probe.py with the question as a separate argument, working in the preserved baseline directory.",
    "sections": [
      {
        "title": "Why use a subprocess?",
        "text": "The original implementation may require an independent dependency environment. Passing the executable explicitly keeps that environment separate from the enhanced application's dependencies. The argument list avoids shell interpolation, while cwd supplies the baseline directory and the inherited environment includes UTF-8 output configuration."
      },
      {
        "title": "Bound the invocation and read its output",
        "text": "The subprocess captures stdout/stderr, requests text UTF-8 decoding, sets a 240-second timeout and enables check=True so a nonzero exit raises an exception. The last nonblank output line is parsed as JSON, matching the probe's output contract. A timeout, failed process or invalid output is an error rather than a made-up measurement. The probe itself reports elapsed research latency; the parent does not replace that metric."
      }
    ]
  },
  "evaluate.py#L52-L68": {
    "title": "Resolve explicit citation mappings without guessing",
    "intro": "reference_index builds two indexes to support the common evaluator. The first maps canonical recorded evidence URLs to lists of actual snippets. The second maps string citation numbers to normalized URLs.",
    "sections": [
      {
        "title": "Follow the enhanced-report path",
        "text": "When a numbered mapping is provided, the function constructs it directly from that mapping's URL fields. This is appropriate for the enhanced agent because Python generated the source numbers before writing. Only matching recorded evidence can later support the resolved URL."
      },
      {
        "title": "Follow the baseline-report path",
        "text": "When numbered is None, the function scans report lines for an explicit numbered reference prefix and exactly one directly written URL. It extracts the reference number from either bracketed or numbered-list notation, strips selected punctuation and canonicalizes the URL. Conflicting mappings for a number become None rather than silently choosing an arbitrary source."
      },
      {
        "title": "Why evidence order is not enough",
        "text": "A bare [1] does not establish that the first search result was cited. Without explicit mapping or a direct URL, the common evaluator must treat the reference as unresolved. Returning separate evidence and number indexes allows later metrics to distinguish citation presence from genuine resolution."
      }
    ]
  },
  "evaluate.py#L71-L108": {
    "title": "Evaluate both systems with the same factual and support judge",
    "intro": "comparable_metrics uses the same sentence heuristic and reference resolver for each report, regardless of how its original system was built. An empty report returns undefined coverage, breakage and support ratios, zero sources/samples and an empty calibration list instead of invented scores.",
    "sections": [
      {
        "title": "Identify and count factual citations",
        "text": "The injected judge labels factual sentences by zero-based index; invalid indices raise ValueError. Sorted unique indices select the factual sentences. For each one the function extracts bracket numbers and direct URLs, resolves them through the mapping or canonicalization, and records every reference. A reference may resolve to None or an unrecorded URL. A cited sentence therefore contributes to coverage even if its reference later proves broken."
      },
      {
        "title": "Evaluate support on a bounded sample",
        "text": "All candidates are selected when there are at most five; otherwise five evenly spaced positions are chosen across the report. Recorded snippets from distinct referenced URLs form the support evidence. If any reference cannot be resolved to recorded evidence, the candidate is marked unsupported without asking a judge to fill the gap. Otherwise the common Support schema asks whether all material assertions in the sentence are supported."
      },
      {
        "title": "Preserve measurements for human calibration",
        "text": "Each pair stores the sentence, evidence, judge decision/reason and human_supported=None for later review. The returned metrics include coverage, broken-reference fraction, number of distinct resolved sources, sampled support rate/count and the pairs. These are common observable metrics, not the enhanced graph's internal verdict or proof of all factual claims. Missing denominators yield None."
      }
    ]
  },
  "evaluate.py#L111-L117": {
    "title": "Save measured records safely and incrementally",
    "intro": "save_records receives the output directory, run rows, blind-review entries, label-to-system key and calibration pairs. It writes four named JSON files: runs.json, blind_review.json, blind_key.json and calibration.json.",
    "sections": [
      {
        "title": "Why use separate files?",
        "text": "Run records retain execution details and metrics, blind-review records present reports and ratings without the system label, the key stores the hidden association and the calibration file keeps sentence/evidence pairs for checking judge agreement. Separating them enables review without requiring a reviewer to read identifying metadata."
      },
      {
        "title": "Follow the write pattern",
        "text": "For each target, with_suffix replaces .json with .tmp. Unicode-preserving indented JSON is written to that temporary path, then temp.replace(target) replaces the destination. Each file replacement avoids exposing half-written JSON at the normal target path. The four replacements are not a single multi-file transaction, however; interruption between them can leave snapshots from different stages. The evaluator calls this after each question pair."
      }
    ]
  },
  "evaluate.py#L120-L163": {
    "title": "Run paired benchmarks and prepare independent human review",
    "intro": "main requires --baseline-python, accepts an output directory defaulting to results and allows a limit from 1 to 15 questions. It creates the directory and rejects a pre-existing runs.json so previous measured records are not accidentally overwritten. Settings.from_env prepares local provider configuration.",
    "sections": [
      {
        "title": "Run the same task against both systems",
        "text": "The code flattens the benchmark dictionary and selects the first requested tasks. For every domain/question, it runs baseline and deep in that order. The baseline subprocess returns the original report and recorded snippets. The enhanced run uses a new Services object and in-memory checkpoint; its numbered source map is flattened into actual evidence records. Each report is passed to comparable_metrics with a fresh judge Services instance, and evaluation usage is recorded separately from research usage."
      },
      {
        "title": "Retain failures and preserve genuine data",
        "text": "Successful records include domain, question, system, result and comparison metrics. An exception creates an explicit error entry with empty report/metrics and the exception type; it does not substitute fabricated success data. Both entries are appended so failures are not silently dropped."
      },
      {
        "title": "Prepare blind review",
        "text": "SystemRandom shuffles the two records within each question pair. Each receives a unique R-number, a separate key maps that ID to system, and the blind sheet contains the question, report and unfilled 1–5 rating. Calibration pairs also retain unfilled human labels. All four files are saved after each pair. The final message reports saved record count, not a claim of superior performance. Human ratings and calibration still need to be collected before drawing conclusions."
      }
    ]
  },
  "evaluate.py#L166-L167": {
    "title": "Keep the evaluator importable without launching benchmarks",
    "intro": "The final main-module guard makes the benchmark command run only when evaluate.py is executed directly. The file also exposes helper functions that other modules can import independently.",
    "sections": [
      {
        "title": "Why separate imports from execution?",
        "text": "The common comparison tests will import comparable_metrics with a mock judge. They must not automatically parse the benchmark CLI, construct real provider adapters or launch fifteen paired research tasks. Such runs could take time, require credentials and incur usage."
      },
      {
        "title": "The actual boundary",
        "text": "When the guard is true, main performs the paired loop and persists the measured records. When imported, only module-level definitions and constants are established. This completes the evaluator's implementation, but building the code has not run the benchmark. Next we add the separate aggregation command that summarizes actual stored records."
      }
    ]
  },
  "file:summarize_results.py": {
    "title": "Introduce the measured-results summarizer",
    "intro": "Create summarize_results.py to turn the benchmark's JSON files into a readable Markdown comparison. The evaluator records per-run measurements and unfilled human-review entries; those should be aggregated transparently rather than turned into a headline based on incomplete data.",
    "sections": [
      {
        "title": "Why keep aggregation separate?",
        "text": "Running provider benchmarks can be expensive, while regenerating a summary of already stored files should be cheap and repeatable. Separating the two lets developers update human ratings or add calibration labels, then rerun only the reporting command."
      },
      {
        "title": "What is present now?",
        "text": "Just an empty module. No result file exists merely because this source file has been created, and no scores are inferred. The next blocks add JSON loading and an averaging helper that deliberately preserves missing values, then construct the Markdown table and human review summary."
      }
    ]
  },
  "summarize_results.py#L1-L5": {
    "title": "Prepare lightweight aggregation dependencies",
    "intro": "The module docstring states the reporting rule: aggregate real benchmark records without treating missing measurements as zero. Its four imports are sufficient for that task.",
    "sections": [
      {
        "title": "Understand each dependency",
        "text": "argparse will let the command select a result directory. json parses the stored run, blind-review, key and calibration files. Path constructs file paths in that directory, and statistics.mean calculates arithmetic means over measurements that actually exist."
      },
      {
        "title": "Why no model or search clients?",
        "text": "Aggregation operates on saved measurements. It should not rerun external research, query a model to invent ratings or contact a provider to estimate unavailable costs. Keeping this module independent of Settings and Services also means the reporting command does not need provider credentials. The following helper specifies what counts as a numeric measurement before a mean is computed."
      }
    ]
  },
  "summarize_results.py#L8-L10": {
    "title": "Average only the values actually measured",
    "intro": "average filters its supplied values to real Python int or float instances and explicitly excludes bool. This matters because bool is a subclass of int in Python; an accidental True rating or flag should not automatically become a numeric performance measurement here.",
    "sections": [
      {
        "title": "Follow the two return values",
        "text": "If the filtered list contains numbers, statistics.mean produces their arithmetic mean and the function returns it together with the count. If no numeric values remain, it returns the pair (None, 0). For example, values [0.02, None, 0.04] produce 0.03 over two measured entries, not a mean over three."
      },
      {
        "title": "Why preserve the sample count?",
        "text": "Two systems may have different numbers of available measurements. The summary will show n alongside each reported average so missing prices or failed runs are visible. This helper does not calculate uncertainty intervals, reject all nonfinite floats or impute missing values."
      }
    ]
  },
  "summarize_results.py#L13-L14": {
    "title": "Load an existing JSON record file",
    "intro": "load_json accepts a directory Path and a filename. The slash operator joins them into the target path. read_text reads its UTF-8 contents, and json.loads parses the text into Python objects returned to the caller.",
    "sections": [
      {
        "title": "Why accept the directory as an argument?",
        "text": "The evaluation command can write separate benchmark runs to different output directories. Passing the selected directory through the summarizer avoids hard-coding a single global results file and helps preserve previous measurements."
      },
      {
        "title": "How failures behave",
        "text": "If the required file is missing, unreadable or malformed JSON, the underlying operation raises rather than silently inventing an empty result. This helper does not validate the entire record schema; summarize expects records produced by the evaluator. The next block reads the four files and calculates only the values their contents support."
      }
    ]
  },
  "summarize_results.py#L17-L45": {
    "title": "Build the comparison table without hiding missing data",
    "intro": "summarize loads runs.json, blind_review.json, blind_key.json and calibration.json from the selected directory. Calibration entries count as labelled only when human_supported is an actual boolean. The Markdown output begins by stating that missing measurements are N/A and each average reports its measured sample count.",
    "sections": [
      {
        "title": "Aggregate recorded metrics",
        "text": "The specs list identifies six metrics: citation coverage, broken-citation rate, sampled support, resolved sources, latency and estimated cost. It specifies whether a metric is in comparison or metrics, its scale and formatting suffix. For each system, the code includes runs with accepted baseline or passed verdicts and calls average on the selected field. The baseline and enhanced timing measurements use their own instrumented execution boundaries, so they are not identical end-to-end measurements. Percentage metrics are scaled by 100; missing measurements display N/A instead of zero, and observed values display n."
      },
      {
        "title": "Show success and human quality separately",
        "text": "For each system, the denominator is all its run records. A returned report is counted only for the accepted verdicts and nonempty text. Blind ratings are linked back to the system using the separate key and selected when they are integers in the 1–5 range. When no ratings exist, the summary says pending rather than assigning a score."
      },
      {
        "title": "Report judge agreement honestly",
        "text": "Labelled calibration pairs are compared with judge_supported to compute agreement, reporting the count and minimum 20 requested; with no labels it remains pending human calibration. Manual research timing is explicitly left for separate recording. The output is a Markdown string, not evidence that a benchmark or human review has already been conducted."
      }
    ]
  },
  "summarize_results.py#L48-L53": {
    "title": "Write the summary for a selected benchmark directory",
    "intro": "main defines --out with results as its default, parses the command-line arguments and converts the chosen directory into a Path. It calls summarize(directory) and writes the returned Markdown to results.md using UTF-8 encoding.",
    "sections": [
      {
        "title": "Why the path is configurable",
        "text": "The evaluator rejects reusing an existing measurement directory. A developer can run separate pilots or full benchmarks, then summarize exactly the intended set of JSON files using the matching --out argument. The report is derived from those records; it does not merge unrelated runs."
      },
      {
        "title": "What this command changes",
        "text": "It writes or replaces only the derived results.md file in the selected directory. The stored per-run measurements, blind ratings and calibration data remain unchanged. Missing or malformed input files cause errors rather than automatically creating a misleading table. No model or search provider call is needed to regenerate this summary."
      }
    ]
  },
  "summarize_results.py#L56-L57": {
    "title": "Provide a separate aggregation entry point",
    "intro": "The __main__ guard calls summarize_results.main when this file is run directly. It does not run the reporting command when another Python module imports the summarize or average helper.",
    "sections": [
      {
        "title": "Why it matters in the final verification phase",
        "text": "An offline test will construct a temporary directory containing a tiny controlled benchmark record and deliberately missing metrics. It must be able to import summarize and inspect the resulting Markdown without parsing the test runner's arguments or writing to the actual project results directory."
      },
      {
        "title": "What is complete at this point?",
        "text": "The measurement pipeline now has components for baseline instrumentation, paired execution, common citation judging, blind review and measured aggregation. The implementation has not produced real benchmark results automatically. The remaining steps introduce offline tests that check these behaviors and ensure the original source's promised rules are reflected in executable assertions."
      }
    ]
  },
  "file:tests/test_core.py": {
    "title": "Introduce the core offline test suite",
    "intro": "Create tests/test_core.py inside the tests directory configured by pyproject.toml. This is the first actual test source file in the replay. Its purpose is to validate the production workflow using controlled evidence and fake provider responses.",
    "sections": [
      {
        "title": "Why test offline?",
        "text": "Live model and search calls introduce cost, network failures and changing output. Tests should be repeatable and should exercise our rules independently of the providers. Fake services can simulate a known research plan, invalid citation, successful correction and persistent failure."
      },
      {
        "title": "What will this module cover?",
        "text": "The coming blocks check exact source grounding, missing and unknown citations, bounded retries, full graph round and rewrite limits, report withholding and SQLite checkpoint retrieval. At this step the file is empty; no assertions have been implemented or executed. These tests will validate program behavior, not claim the real model always returns correct evidence."
      }
    ]
  },
  "tests/test_core.py#L1-L7": {
    "title": "Import dependencies for credential-free verification",
    "intro": "The module docstring explicitly states that these checks use fake providers with no credentials or external requests. The import block brings together the real code we want to test and SimpleNamespace for lightweight test configuration.",
    "sections": [
      {
        "title": "Map imports to the test responsibilities",
        "text": "Plan, Finding, Extraction, Reflection, Support and FactualLabel create valid structured mock model responses. filter_results and retry test service-boundary rules directly. grounded_findings, number_sources and inspect_report cover evidence and citation validation. build_graph, execute and checkpoint expose the assembled workflow and runtime."
      },
      {
        "title": "Why import production functions instead of reproducing them?",
        "text": "A test should exercise the exact implementation used by the real application. If it rewrote the grounding algorithm inside the test, it could pass without validating the actual code. Importing these modules sets up the test definitions; it does not execute the test suite or contact providers."
      }
    ]
  },
  "tests/test_core.py#L10-L10": {
    "title": "Define a controlled evidence fixture",
    "intro": "TEXT is one fixed sentence about a controlled study observing improvement in its tested population. It is a deliberately synthetic piece of text used to test matching and pipeline behavior, not a real research finding or an asserted empirical result.",
    "sections": [
      {
        "title": "Why use one known sentence?",
        "text": "The tests can build a sufficiently long fake page by repeating TEXT, provide the exact sentence as a snippet and know precisely whether a proposed excerpt exists. This avoids dependence on a real web page changing or becoming unavailable."
      },
      {
        "title": "What the fixture helps distinguish",
        "text": "A valid-looking URL and a plausible claim should not pass when the snippet is missing from the retained page. The following tests mix this known text with fabricated source references and quotations. The fixture itself does not test semantic support; the fake Support judge and explicit grounding checks are separate tools."
      }
    ]
  },
  "tests/test_core.py#L13-L24": {
    "title": "Test that evidence must be fetched and text must match",
    "intro": "test_sources_must_be_fetched_and_exact first supplies filter_results with two fake results. One has a URL fragment and real raw_content built from TEXT repeated three times; the other only has a content summary. The assertion expects the latter to be discarded and one source retained.",
    "sections": [
      {
        "title": "Challenge the grounding function",
        "text": "The Extraction contains three proposals: one for the canonical URL and exact TEXT, another for the source that lacked fetched text, and a third using the valid URL with an invented quotation. grounded_findings should accept only the first. The test checks that exactly one finding remains."
      },
      {
        "title": "Confirm numbering from accepted evidence",
        "text": "number_sources should produce exactly one string key, \"1\". This connects filtering, canonicalization, exact normalized snippet matching and numbering in one deterministic example. Passing the test would show that these specific fabricated inputs are rejected; it does not prove that every possible misleading claim is caught or that real web evidence is true."
      }
    ]
  },
  "tests/test_core.py#L27-L31": {
    "title": "Test missing and unknown numbered citations independently",
    "intro": "test_unknown_and_missing_citations supplies inspect_report with two candidate factual sentences. One contains [99], which is absent from the provided source mapping containing only \"1\"; the other has no citation. The short draft also omits required content, so it is expected to return errors.",
    "sections": [
      {
        "title": "Read the metric assertions",
        "text": "The only present reference number is unknown, so broken_citation_rate must equal 1 (all references broken). One of two candidate factual sentences contains a bracket citation, so citation_coverage must equal 0.5. Coverage counts the presence of a citation, not whether its identifier is valid."
      },
      {
        "title": "Why this test is important",
        "text": "A report with many citation markers can appear well supported while referring to nonexistent sources. Separate coverage and broken-reference metrics prevent that superficial pattern from being mistaken for quality. The test asserts errors and those two exact metric values; it does not require a specific ordering of the error messages."
      }
    ]
  },
  "tests/test_core.py#L34-L43": {
    "title": "Verify that transient retries stop at the hard limit",
    "intro": "test_retry_is_bounded creates a list called calls and a nested fail function. Every invocation appends a marker and raises TimeoutError, a transient failure type recognized by retry. The test supplies a replacement sleep callable that does nothing.",
    "sections": [
      {
        "title": "Why inject the sleep function?",
        "text": "Real retries wait between attempts. A test of the attempt limit does not need to spend that wall-clock time, so the no-op sleep makes the failure fast and deterministic without changing the retry function's production behavior."
      },
      {
        "title": "Follow the expected result",
        "text": "The retry helper starts with its default three attempts. Each invocation fails, the final TimeoutError is caught by the test, and len(calls) must equal 3. This specifically checks that calls do not continue indefinitely on a persistent timeout. It does not independently assert which sleep durations were requested or that a nonretryable exception stops after one attempt."
      }
    ]
  },
  "tests/test_core.py#L46-L47": {
    "title": "Establish a test service that can run the real graph",
    "intro": "FakeServices begins with a class-level settings attribute built from SimpleNamespace(max_concurrency=3). execute expects services.settings.max_concurrency when configuring the graph; this simple object supplies precisely that part of the real adapter's interface without constructing a Settings instance or provider clients.",
    "sections": [
      {
        "title": "Why create a fake rather than call external APIs?",
        "text": "The full workflow should be tested under predictable conditions. A real LLM might produce variable plans and responses or fail because of network access, making it difficult to distinguish code defects from provider variability."
      },
      {
        "title": "How the fake will be used",
        "text": "The following methods provide controlled search results, schema-specific model responses, draft text and usage summaries. The graph and runner will remain the real implementations. This declaration alone does not exercise a node or verify any behavior; it only begins defining the injectable test adapter."
      }
    ]
  },
  "tests/test_core.py#L49-L51": {
    "title": "Give the fake controllable failure behavior",
    "intro": "FakeServices.__init__ accepts always_fail, defaulting to False. The instance stores that flag and initializes writes to zero. This gives each fresh fake service its own state describing how many drafts it has generated and whether correction should ever succeed.",
    "sections": [
      {
        "title": "Why keep a write counter?",
        "text": "The real graph permits an initial draft and at most one rewrite. The fake writer will use writes to produce an invalid citation on its first call and, normally, a valid one on the second. When always_fail is true it will continue returning the invalid citation."
      },
      {
        "title": "How this supports two test cases",
        "text": "One graph test expects eventual success after one rewrite; another expects a final failure and withheld report. Fresh service instances prevent their counters from interfering. The constructor does not simulate an actual model request or make the verdict itself; the real writer, verifier and routing logic must react to the fake's controlled outputs."
      }
    ]
  },
  "tests/test_core.py#L53-L54": {
    "title": "Supply deterministic fetched evidence to workers",
    "intro": "FakeServices.search accepts a question and returns a list containing one record: a fixed example.org page URL, the title Study, and TEXT repeated three times as the text field. This is already in the normalized shape that the production Services.search method would return after filtering.",
    "sections": [
      {
        "title": "Why bypass the actual provider?",
        "text": "The test's purpose is to exercise the graph, not Tavily's remote behavior. Returning exactly the same local evidence for every question ensures that no API key, network access or changing search result is needed. The separate grounding test exercises filter_results directly."
      },
      {
        "title": "How the record moves through the graph",
        "text": "The research node will pass this evidence to the fake structured extraction method. Its proposed snippet can then be checked by the real grounded_findings function. Notice that the query is accepted for interface compatibility but does not affect this fake response; that is intentional isolation, not realistic search relevance."
      }
    ]
  },
  "tests/test_core.py#L56-L67": {
    "title": "Return predictable schema objects for every graph task",
    "intro": "The fake structured method examines the schema argument rather than sending instructions and payload to a language model. It returns actual Pydantic model instances so the production nodes receive the same kinds of objects as they expect from the real adapter.",
    "sections": [
      {
        "title": "Exercise planning, research and reflection",
        "text": "For Plan it returns three distinct questions, designating the third as counter-evidence using index 2. For Extraction it returns one Finding whose sub_question comes from the actual payload and whose fixed URL and snippet match the fake search evidence. Reflection always returns one unresolved gap and done=False; this deliberately tests whether the graph stops at its own hard limit even when the model never decides it is done."
      },
      {
        "title": "Exercise verification and catch unexpected calls",
        "text": "FactualLabel marks index zero as factual, and Support always returns a positive controlled judgment. The verifier still performs actual citation-number and report-format checks, so a false reference cannot pass just because this mock judge says supported. An unrecognized schema raises AssertionError. These responses are intentionally artificial, enabling repeatable orchestration tests rather than evaluating model intelligence."
      }
    ]
  },
  "tests/test_core.py#L69-L74": {
    "title": "Produce controlled invalid and valid report drafts",
    "intro": "The fake writer increments its writes counter on every invocation, then chooses the bracket reference number. The first call uses 99 even when normal behavior is enabled; a later call uses 1 unless the instance was configured with always_fail=True.",
    "sections": [
      {
        "title": "Build a representative draft",
        "text": "The sentence contains the selected numbered citation. The function repeats that sentence 65 times for a sufficiently long Key Findings body, includes an initial Summary sentence and adds a What we don't know section. The deliberately repetitive text is a fixture satisfying the structural length and heading requirements, not a high-quality research report."
      },
      {
        "title": "Why vary just the citation number?",
        "text": "Grounded fake evidence is numbered [1], so [99] is unknown. The real verifier must reject the first report, route to exactly one rewrite and recheck the second. In always-fail mode both attempts remain invalid. This targeted change tests correction and release rules without relying on unpredictable LLM text quality."
      }
    ]
  },
  "tests/test_core.py#L76-L77": {
    "title": "Return an explicitly unavailable fake cost",
    "intro": "FakeServices.usage_summary returns a dictionary containing estimated_cost_usd set to None. This matches the interface used by the real execute function, which merges service usage into its final metrics.",
    "sections": [
      {
        "title": "Why not invent token counts?",
        "text": "The fake never performs paid model or search requests. It does not return provider usage metadata, so fabricating realistic token counts or an actual provider price would add misleading assumptions. None communicates that no cost estimate is available from this fixture; it is different from a measured monetary zero."
      },
      {
        "title": "How the runner uses this",
        "text": "After the graph finishes, execute combines graph metrics such as research rounds and rewrites with the fake usage summary and measured local elapsed time. The test can assert the real workflow counters without requiring provider-specific accounting. This completes the minimum adapter interface needed for full offline graph tests."
      }
    ]
  },
  "tests/test_core.py#L80-L88": {
    "title": "Verify research round limits and successful correction",
    "intro": "test_graph_round_and_rewrite_limits creates a fresh FakeServices and executes the real graph through an in-memory saver. The fake reflection never declares completion, and its first draft cites the nonexistent source [99]. These inputs intentionally exercise both bounded loops.",
    "sections": [
      {
        "title": "Trace the expected flow",
        "text": "The planner starts with three questions. The first search round is followed by reflection, which requests another round while the initial zero-based counter allows it. One more additional round is permitted, but once the maximum is reached the reflector must route to writing. The invalid initial draft fails verification; the graph permits one rewrite, whose second draft uses [1]."
      },
      {
        "title": "What the assertions prove",
        "text": "The result must have passed as its verdict, record exactly three total research rounds and one rewrite, and report two writer calls. The final returned report must contain [1]. These assertions jointly verify the real graph topology, the hard limits, the correction path and the runner's release policy with controlled inputs. They do not measure live research quality, concurrency timing or actual provider reliability."
      }
    ]
  },
  "tests/test_core.py#L91-L97": {
    "title": "Verify that a permanently invalid draft stays withheld",
    "intro": "test_graph_withholds_failed_report creates FakeServices with always_fail=True, making both initial and corrected drafts cite the invalid reference number 99. It then executes the real graph using a fresh in-memory checkpoint saver.",
    "sections": [
      {
        "title": "Follow the failure path",
        "text": "The research stage still produces valid grounded evidence. The first draft fails citation verification, so the graph is allowed to perform one correction attempt. Because the second draft is still invalid, after_verification must terminate instead of scheduling a third writer call. The finished graph has a failed verdict."
      },
      {
        "title": "Verify publication independently",
        "text": "The test expects verdict to be failed, report to be the empty string, and writes to equal two. This last assertion checks the hard correction budget, while the empty report verifies the runner's output gate rather than merely trusting an internal status flag. A failed draft can exist in workflow state; this test demonstrates that the public execute return value withholds it."
      }
    ]
  },
  "tests/test_core.py#L100-L103": {
    "title": "Reject invalid report length and raw links",
    "intro": "test_bad_length_and_direct_url_are_rejected constructs a small Markdown report containing the required Summary, Key Findings and What we don't know headings, a raw URL, and numbered reference [1]. The provided source map contains the key \"1\", so a valid-looking citation number alone is not enough to make the draft acceptable.",
    "sections": [
      {
        "title": "Read the two targeted assertions",
        "text": "inspect_report returns its error list and additional values; the test ignores the latter with underscores. It checks that at least one error mentions the required 600–1000-word range and that at least one mentions raw links. Both defects should be identified, regardless of other failures or error ordering."
      },
      {
        "title": "Why test multiple independent rules?",
        "text": "An invalid draft should not bypass the format contract because it references an allowed number. The enhanced writer must produce the required length and leave direct URLs to the generated Sources section. This is a deterministic inspection test; it does not invoke the model-based support judge or claim the sample URL is real evidence."
      }
    ]
  },
  "tests/test_core.py#L106-L114": {
    "title": "Test a completed SQLite checkpoint round trip",
    "intro": "test_sqlite_checkpoint_round_trip uses pytest's tmp_path fixture to create a database path isolated from ordinary project data. Inside a checkpoint(db) context it executes the real graph with FakeServices and the explicit thread ID offline-test.",
    "sections": [
      {
        "title": "Close and reopen the persistent saver",
        "text": "The first with block ends, releasing its SQLite saver. The test then opens a new saver for the same file and calls the real inspect function with a fresh fake service and the same thread identifier. This verifies that the data comes from a stored thread rather than simply retaining the original in-memory graph object."
      },
      {
        "title": "Validate the retrieved result",
        "text": "The inspected verdict must be passed and the report must contain [1]. This checks persistence of an accepted report across saver lifetimes and the inspect publication gate for that case. It does not simulate a process crash halfway through a node or verify every persisted field; the separate interruption/resume test will examine pending-work recovery."
      }
    ]
  },
  "file:tests/test_project.py": {
    "title": "Introduce the comparative and recovery test module",
    "intro": "Create tests/test_project.py to cover behaviors beyond the core grounding and graph tests. The production project also needs confidence in the baseline probe, common evaluator, explicit counter-evidence routing, interrupted-run recovery and results aggregation.",
    "sections": [
      {
        "title": "Why separate these tests?",
        "text": "The core suite defines reusable FakeServices and verifies the main pipeline. This second suite focuses on interactions between modules and the integrity of comparative measurements. Its own mock objects can exercise the original-like provider interface and the common judge without running live benchmarks."
      },
      {
        "title": "What exists at this step?",
        "text": "Only the empty test file has been introduced in the existing tests directory. No comparative metrics or resume assertions have executed yet. The following blocks import the required functions, define controlled baseline/judge fixtures, and use them to test measured outputs and failure cases."
      }
    ]
  },
  "tests/test_project.py#L1-L12": {
    "title": "Import comparative, aggregation and recovery test tools",
    "intro": "The docstring narrows the purpose of this module to offline checks of instrumentation, evaluation and recovery. json and Path assist with temporary result files, SimpleNamespace allows simple mock client responses, and pytest supplies test fixtures and exception assertions.",
    "sections": [
      {
        "title": "Connect the production helpers",
        "text": "measure exercises baseline instrumentation; comparable_metrics checks the common evaluator; summarize turns controlled JSON records into Markdown. FactualLabel and Support structure the mock judge's responses. ResearchNodes gives direct access to planner behavior, while execute and checkpoint support interrupted-thread tests."
      },
      {
        "title": "Reuse the existing test service",
        "text": "FakeServices is imported from test_core, so the recovery behavior can be checked with the same deterministic evidence and draft sequence used in the main tests. This keeps the fixtures consistent without duplicating provider simulation. Importing these helpers does not launch a benchmark, create a provider connection or run the tests; pytest will execute the test functions later."
      }
    ]
  },
  "tests/test_project.py#L15-L15": {
    "title": "Establish a mock original-agent module",
    "intro": "BaselineModule starts a class used as a stand-in for the dynamically loaded original baseline. It will expose the same relevant attributes expected by instrument: TavilySearch, ChatOpenAI and build_graph.",
    "sections": [
      {
        "title": "Why represent a module with a class?",
        "text": "The instrumentation only needs an object whose attributes can be read and reassigned. A class containing nested client classes and a class method is sufficient for this isolated test, without writing another Python file or loading the real baseline environment."
      },
      {
        "title": "What are we trying to verify?",
        "text": "The later test passes this object directly to measure. The wrapper should call the original-like methods, capture evidence and token counts, and return the original graph's report. This declaration is only the container; its nested clients and graph builder are supplied next. It does not claim to simulate every behavior of the preserved baseline."
      }
    ]
  },
  "tests/test_project.py#L16-L21": {
    "title": "Mock the baseline search client's returned data",
    "intro": "The nested TavilySearch class accepts arbitrary keyword options in its constructor but does not create a remote client. Its invoke method always returns a dictionary containing a results list with one fixed URL, one title and a content string constructed by repeating Evidence 100 times.",
    "sections": [
      {
        "title": "Why use a long snippet?",
        "text": "The baseline instrumentation captures at most the first 500 characters of each returned content field to align with the preserved baseline's synthesis snippet limit. Returning a substantially longer string makes that truncation observable in the later test instead of accidentally passing with a naturally short response."
      },
      {
        "title": "Preserve the interface shape",
        "text": "The result uses content rather than the enhanced search adapter's text field because it represents the original client interface being wrapped. The fake ignores the query by design and performs no actual search. Its predictable response allows the test to check what the wrapper records without assuming anything about live provider results."
      }
    ]
  },
  "tests/test_project.py#L23-L28": {
    "title": "Mock returned baseline model usage",
    "intro": "The nested ChatOpenAI class also accepts arbitrary constructor keyword arguments without creating a real SDK client. Its invoke method returns a SimpleNamespace containing content set to Report and usage_metadata with 11 input tokens and 7 output tokens.",
    "sections": [
      {
        "title": "Why use metadata rather than count text?",
        "text": "The baseline probe measures the metadata returned by the model client. The fixed numbers are test fixtures, intentionally independent of the length of the mock report; the instrumentation should preserve these reported values rather than tokenize the string itself or infer cost from word count."
      },
      {
        "title": "What this enables",
        "text": "When the original-like graph calls ChatOpenAI, the wrapper can intercept and tally one returned usage record while passing the response unchanged to the graph. The later test asserts those exact token values. This is a test of the accounting pathway, not a claim about real model tokenization or provider billing."
      }
    ]
  },
  "tests/test_project.py#L30-L36": {
    "title": "Build a tiny original-like graph for instrumentation",
    "intro": "BaselineModule.build_graph is a class method that returns a SimpleNamespace with an invoke callable. The nested invoke accepts state, reads its query, instantiates the class's TavilySearch and calls search, then instantiates ChatOpenAI and invokes it with an empty message list.",
    "sections": [
      {
        "title": "Why access classes through cls?",
        "text": "instrument replaces module.TavilySearch and module.ChatOpenAI with wrapper classes. When the test graph uses cls.TavilySearch and cls.ChatOpenAI at runtime, it goes through those replacements rather than bypassing them. Each wrapper still constructs and calls the corresponding original mock client."
      },
      {
        "title": "Return the graph-shaped result",
        "text": "The function returns a dictionary containing report from response.content, matching the relevant output shape of the original graph. SimpleNamespace supplies the invoke attribute expected by measure without needing a real LangGraph workflow. This minimal substitute tests the measurement wiring and preservation of returned values, not the original agent's search or reasoning algorithm."
      }
    ]
  },
  "tests/test_project.py#L39-L44": {
    "title": "Verify the observed baseline snippet and usage values",
    "intro": "test_baseline_probe_preserves_snippet_limit_and_usage calls measure with the fixed question and BaselineModule instead of loading the actual preserved agent. measure instruments its mock clients, invokes the original-like graph and returns the captured evidence and metrics.",
    "sections": [
      {
        "title": "Check the exact evidence boundary",
        "text": "The fake search returns a long content string. The test asserts that the first recorded snippet is exactly 500 characters, rather than the entire mock result or an invented full-page excerpt. This verifies that the captured comparison evidence follows the expected baseline snippet limit."
      },
      {
        "title": "Check measured counts",
        "text": "The mock model supplied 11 input and 7 output tokens, and the graph issued one search call. The corresponding metrics must equal those values. Together the assertions verify that wrapping the clients captures their returned data. They do not test actual provider prices, live timing accuracy or the quality of the baseline's generated report."
      }
    ]
  },
  "tests/test_project.py#L47-L47": {
    "title": "Establish a deterministic common-evaluation judge",
    "intro": "Judge is a small class that will implement the structured method expected by comparable_metrics. Instead of making live model calls to classify factual assertions and evaluate support, it returns controlled schema objects.",
    "sections": [
      {
        "title": "Why isolate the judge?",
        "text": "The common evaluator has important deterministic logic of its own: sentence indexing, reference extraction, mapping, evidence lookup and metric arithmetic. We want tests that can fail because these rules are wrong, not because a live LLM decided that a sentence was subjective."
      },
      {
        "title": "What behavior is planned?",
        "text": "Its factual classifier will label every supplied candidate sentence. Its support response will be positive for calls that actually reach it, so a broken citation must be detected in the evaluator's own reference-resolution logic before the mock judgment could accept it. The bare class header does not perform any evaluations yet."
      }
    ]
  },
  "tests/test_project.py#L48-L51": {
    "title": "Make judge outputs predictable for reference tests",
    "intro": "Judge.structured receives the schema, instructions and payload. When asked for FactualLabel, it returns all zero-based positions from the length of payload[\"sentences\"]. This guarantees that both sentences in the upcoming comparison test participate in metric calculations.",
    "sections": [
      {
        "title": "Understand the support branch",
        "text": "For other calls the fake returns Support(supported=True, reason=...). In the intended test use those calls are support judgments. The response reason is explicitly mock evidence text; it is not checking semantic entailment of the real sentence."
      },
      {
        "title": "Why a positive verdict is useful",
        "text": "The evaluator should resolve every citation against recorded evidence before asking for a judgment. An unresolved sentence must be marked unsupported in deterministic code even though this test judge would otherwise accept it. The controlled classifier also removes uncertainty about which statements count as factual, enabling exact coverage and broken-reference assertions."
      }
    ]
  },
  "tests/test_project.py#L54-L61": {
    "title": "Verify common metrics on an explicitly numbered baseline",
    "intro": "test_comparison_resolves_explicit_numbered_baseline gives the evaluator one recorded evidence URL and a report containing two factual sentences: a claim citing [1] and another citing [9]. The report includes an explicit Sources line mapping [1] to the recorded URL, but no mapping for [9].",
    "sections": [
      {
        "title": "Resolve references before judging",
        "text": "The common reference_index should match the explicit [1] line and canonicalize its URL. The first sentence reaches the positive mock judge because its recorded evidence exists. The second has no resolvable mapping and must be marked unsupported without inventing a source based on list position."
      },
      {
        "title": "Read all four metric expectations",
        "text": "Both sentences have citation markers, giving citation_coverage=1. One of two references is broken, so broken_citation_rate=0.5. One of two sampled sentences is supported, so support_rate=0.5, and one distinct cited recorded source gives source_count=1. This exact test shows why 100% citation presence does not mean 100% support. It tests resolution and metric arithmetic under a controlled judge, not genuine semantic accuracy."
      }
    ]
  },
  "tests/test_project.py#L64-L67": {
    "title": "Verify that bare reference numbers are never guessed",
    "intro": "test_comparison_does_not_guess_source_order supplies a report containing only A claim [1] and a separate recorded evidence list with one URL. There is no explicit source mapping in the report, and the caller does not provide a numbered source dictionary.",
    "sections": [
      {
        "title": "Why this case matters",
        "text": "A tempting shortcut would map the first recorded search result to citation number 1. That would fabricate the relationship between a report reference and evidence; search ordering alone cannot establish what the author cited. The reference_index contract deliberately avoids such guesses."
      },
      {
        "title": "Follow the expected metrics",
        "text": "The reference number is recognized as a citation but resolves to no known URL. The evaluator must report broken_citation_rate=1 and support_rate=0, even with the positive mock judge. This confirms that missing mappings remain errors instead of becoming artificial evidence and complements the previous test of a legitimately explicit mapping."
      }
    ]
  },
  "tests/test_project.py#L70-L73": {
    "title": "Verify that the selected counter-evidence query is marked",
    "intro": "test_counter_evidence_is_explicitly_dispatched constructs ResearchNodes with FakeServices and directly calls its planner using a fixed question. The fake Plan contains three questions and identifies the zero-based index 2 as the counter-evidence query.",
    "sections": [
      {
        "title": "Read the planner assertions",
        "text": "The returned sub_questions list must have length three. Its third item must start with the exact prefix Criticism, limitations and counter-evidence:. That verifies that the planner carries the designated model index into the actual query text rather than dropping the intent in an unused metadata field."
      },
      {
        "title": "What is and is not verified",
        "text": "The test name refers to dispatch, but the function directly exercises the planner output, not the Send objects or network requests. The graph dispatcher uses that list in production, so this assertion establishes the query text that will be dispatched. It does not establish that a search provider actually finds criticism or that counter-evidence is sufficiently represented in a live report."
      }
    ]
  },
  "tests/test_project.py#L76-L87": {
    "title": "Verify recovery after an interrupted checkpointed run",
    "intro": "test_interrupted_run_can_resume creates an isolated SQLite file using tmp_path. It defines a progress callback called interrupt, which raises RuntimeError when it receives the planner's first progress message beginning with Planned.",
    "sections": [
      {
        "title": "Simulate interruption deliberately",
        "text": "Inside the first checkpoint context, pytest.raises expects the injected RuntimeError with its specific message. execute starts a thread named resume-test with fake providers and the callback. The interruption happens after the planner update is streamed, exercising an interrupted graph with saved state and pending work rather than an ordinary completed thread."
      },
      {
        "title": "Resume from the same durable thread",
        "text": "The test closes the saver, reopens the same database and invokes execute with question=None, a fresh FakeServices, the same thread ID and resume=True. The runner must locate the saved checkpoint and continue pending nodes instead of requiring a new question or overwriting the original thread."
      },
      {
        "title": "Check the recovery outcome",
        "text": "The final verdict must be passed and the metrics must mark resumed_partial_usage as true. This verifies recovery across saver lifetimes for the simulated interruption point and preserves the meaning of partial usage measurements. It does not prove arbitrary crash recovery or fully reconstruct historical provider costs across separate service instances."
      }
    ]
  },
  "tests/test_project.py#L90-L97": {
    "title": "Verify that missing benchmark measurements stay missing",
    "intro": "test_aggregation_preserves_missing_values creates two controlled run records: an accepted baseline report without a cost measurement and a passed enhanced report with estimated_cost_usd=0.02. Both have empty comparative metrics. Empty blind-review, key and calibration containers ensure no human labels are available.",
    "sections": [
      {
        "title": "Exercise the actual aggregation code",
        "text": "The test writes the four expected JSON files into pytest's temporary directory using json.dumps, then calls summarize rather than constructing a replacement expected table. The result should contain a row where the baseline cost is N/A and the enhanced cost is 0.02 with n=1."
      },
      {
        "title": "Why the second assertion matters",
        "text": "The report must also say pending human calibration. Missing ratings and support labels cannot be treated as zero, agreement or a completed review. This test checks explicit preservation of unavailable values and the measured sample count in the actual report. It does not establish which system is cheaper from a single fixture or validate a real benchmark result."
      }
    ]
  },
  "file:ci.sh": {
    "title": "Introduce the continuous-integration command script",
    "intro": "Create ci.sh as the final source file in the replay. The application, comparison harness and offline test suites are already defined; we now need a repeatable command sequence that prepares dependencies and runs verification from the project directory.",
    "sections": [
      {
        "title": "Why make checks reproducible?",
        "text": "A developer should be able to run the same compilation and test commands used by a continuous-integration environment. A small script reduces differences in the order of setup, syntax checks and test execution."
      },
      {
        "title": "What exists now?",
        "text": "The file has just been created and is empty. It has not installed anything, invoked Python or run pytest. Its next block will specify the shell, fail-fast behavior, uv dependency sync, compilation and tests. The presence of a verification script is not itself a passing CI result; the commands must actually be executed in a compatible environment."
      }
    ]
  },
  "ci.sh#L1-L5": {
    "title": "Complete the offline verification command sequence",
    "intro": "The final block builds the contents of ci.sh. Its shebang selects sh through env. set -eu makes the shell stop on ordinary failed commands and treats expansion of unset variables as an error, helping avoid continuing after a broken setup.",
    "sections": [
      {
        "title": "Follow the verification sequence",
        "text": "First, uv sync --group dev prepares the project's declared dependencies and development group, including pytest. This is environment setup and may require network access to obtain packages; the test logic itself is designed not to need live research credentials. Next, uv run python -m compileall -q . compiles Python source under the current directory quietly, catching syntax/compilation problems. Finally, uv run pytest -q runs the configured test suite with concise output."
      },
      {
        "title": "Understand the two levels of verification",
        "text": "Successful compilation does not prove correct runtime behavior, while the tests exercise known scenarios: evidence grounding, references, retries, graph limits, report withholding, persistence recovery and measurement integrity. Passing those checks would still not establish that every real model output is trustworthy or that the enhanced agent wins a live benchmark."
      },
      {
        "title": "Where the project stands",
        "text": "All 18 included files and their 119 code blocks have now been introduced across the 137 replay steps. The application is structurally complete in this replay; execution, live credentials, actual benchmark measurements and human calibration remain separate actions. The script records how verification should be performed, not an invented test result."
      }
    ]
  }
});
