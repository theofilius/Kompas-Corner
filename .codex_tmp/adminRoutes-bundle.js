// resources/js/wayfinder/index.ts
var urlDefaults = {};
var queryParams = (options) => {
  if (!options || !options.query && !options.mergeQuery) {
    return "";
  }
  const query = options.query ?? options.mergeQuery;
  const includeExisting = options.mergeQuery !== void 0;
  const getValue = (value) => {
    if (value === true) {
      return "1";
    }
    if (value === false) {
      return "0";
    }
    return value.toString();
  };
  const params = new URLSearchParams(
    includeExisting && typeof window !== "undefined" ? window.location.search : ""
  );
  for (const key in query) {
    if (query[key] === void 0 || query[key] === null) {
      params.delete(key);
      continue;
    }
    if (Array.isArray(query[key])) {
      if (params.has(`${key}[]`)) {
        params.delete(`${key}[]`);
      }
      query[key].forEach((value) => {
        params.append(`${key}[]`, value.toString());
      });
    } else if (typeof query[key] === "object") {
      params.forEach((_, paramKey) => {
        if (paramKey.startsWith(`${key}[`)) {
          params.delete(paramKey);
        }
      });
      for (const subKey in query[key]) {
        if (typeof query[key][subKey] === "undefined") {
          continue;
        }
        if (["string", "number", "boolean"].includes(
          typeof query[key][subKey]
        )) {
          params.set(
            `${key}[${subKey}]`,
            getValue(query[key][subKey])
          );
        }
      }
    } else {
      params.set(key, getValue(query[key]));
    }
  }
  const str = params.toString();
  return str.length > 0 ? `?${str}` : "";
};
var applyUrlDefaults = (existing) => {
  const existingParams = { ...existing ?? {} };
  for (const key in urlDefaults) {
    if (existingParams[key] === void 0 && urlDefaults[key] !== void 0) {
      existingParams[key] = urlDefaults[key];
    }
  }
  return existingParams;
};

// resources/js/routes/admin/authors/index.ts
var index = (options) => ({
  url: index.url(options),
  method: "get"
});
index.definition = {
  methods: ["get", "head"],
  url: "/admin/authors"
};
index.url = (options) => {
  return index.definition.url + queryParams(options);
};
index.get = (options) => ({
  url: index.url(options),
  method: "get"
});
index.head = (options) => ({
  url: index.url(options),
  method: "head"
});
var indexForm = (options) => ({
  action: index.url(options),
  method: "get"
});
indexForm.get = (options) => ({
  action: index.url(options),
  method: "get"
});
indexForm.head = (options) => ({
  action: index.url({
    [options?.mergeQuery ? "mergeQuery" : "query"]: {
      _method: "HEAD",
      ...options?.query ?? options?.mergeQuery ?? {}
    }
  }),
  method: "get"
});
index.form = indexForm;
var store = (options) => ({
  url: store.url(options),
  method: "post"
});
store.definition = {
  methods: ["post"],
  url: "/admin/authors"
};
store.url = (options) => {
  return store.definition.url + queryParams(options);
};
store.post = (options) => ({
  url: store.url(options),
  method: "post"
});
var storeForm = (options) => ({
  action: store.url(options),
  method: "post"
});
storeForm.post = (options) => ({
  action: store.url(options),
  method: "post"
});
store.form = storeForm;
var update = (args, options) => ({
  url: update.url(args, options),
  method: "put"
});
update.definition = {
  methods: ["put", "patch"],
  url: "/admin/authors/{author}"
};
update.url = (args, options) => {
  if (typeof args === "string" || typeof args === "number") {
    args = { author: args };
  }
  if (typeof args === "object" && !Array.isArray(args) && "id" in args) {
    args = { author: args.id };
  }
  if (Array.isArray(args)) {
    args = {
      author: args[0]
    };
  }
  args = applyUrlDefaults(args);
  const parsedArgs = {
    author: typeof args.author === "object" ? args.author.id : args.author
  };
  return update.definition.url.replace("{author}", parsedArgs.author.toString()).replace(/\/+$/, "") + queryParams(options);
};
update.put = (args, options) => ({
  url: update.url(args, options),
  method: "put"
});
update.patch = (args, options) => ({
  url: update.url(args, options),
  method: "patch"
});
var updateForm = (args, options) => ({
  action: update.url(args, {
    [options?.mergeQuery ? "mergeQuery" : "query"]: {
      _method: "PUT",
      ...options?.query ?? options?.mergeQuery ?? {}
    }
  }),
  method: "post"
});
updateForm.put = (args, options) => ({
  action: update.url(args, {
    [options?.mergeQuery ? "mergeQuery" : "query"]: {
      _method: "PUT",
      ...options?.query ?? options?.mergeQuery ?? {}
    }
  }),
  method: "post"
});
updateForm.patch = (args, options) => ({
  action: update.url(args, {
    [options?.mergeQuery ? "mergeQuery" : "query"]: {
      _method: "PATCH",
      ...options?.query ?? options?.mergeQuery ?? {}
    }
  }),
  method: "post"
});
update.form = updateForm;
var destroy = (args, options) => ({
  url: destroy.url(args, options),
  method: "delete"
});
destroy.definition = {
  methods: ["delete"],
  url: "/admin/authors/{author}"
};
destroy.url = (args, options) => {
  if (typeof args === "string" || typeof args === "number") {
    args = { author: args };
  }
  if (typeof args === "object" && !Array.isArray(args) && "id" in args) {
    args = { author: args.id };
  }
  if (Array.isArray(args)) {
    args = {
      author: args[0]
    };
  }
  args = applyUrlDefaults(args);
  const parsedArgs = {
    author: typeof args.author === "object" ? args.author.id : args.author
  };
  return destroy.definition.url.replace("{author}", parsedArgs.author.toString()).replace(/\/+$/, "") + queryParams(options);
};
destroy.delete = (args, options) => ({
  url: destroy.url(args, options),
  method: "delete"
});
var destroyForm = (args, options) => ({
  action: destroy.url(args, {
    [options?.mergeQuery ? "mergeQuery" : "query"]: {
      _method: "DELETE",
      ...options?.query ?? options?.mergeQuery ?? {}
    }
  }),
  method: "post"
});
destroyForm.delete = (args, options) => ({
  action: destroy.url(args, {
    [options?.mergeQuery ? "mergeQuery" : "query"]: {
      _method: "DELETE",
      ...options?.query ?? options?.mergeQuery ?? {}
    }
  }),
  method: "post"
});
destroy.form = destroyForm;
var authors = {
  index,
  store,
  update,
  destroy
};
var authors_default = authors;

// resources/js/routes/admin/articles/index.ts
var index2 = (options) => ({
  url: index2.url(options),
  method: "get"
});
index2.definition = {
  methods: ["get", "head"],
  url: "/admin/articles"
};
index2.url = (options) => {
  return index2.definition.url + queryParams(options);
};
index2.get = (options) => ({
  url: index2.url(options),
  method: "get"
});
index2.head = (options) => ({
  url: index2.url(options),
  method: "head"
});
var indexForm2 = (options) => ({
  action: index2.url(options),
  method: "get"
});
indexForm2.get = (options) => ({
  action: index2.url(options),
  method: "get"
});
indexForm2.head = (options) => ({
  action: index2.url({
    [options?.mergeQuery ? "mergeQuery" : "query"]: {
      _method: "HEAD",
      ...options?.query ?? options?.mergeQuery ?? {}
    }
  }),
  method: "get"
});
index2.form = indexForm2;
var update2 = (args, options) => ({
  url: update2.url(args, options),
  method: "put"
});
update2.definition = {
  methods: ["put", "patch"],
  url: "/admin/articles/{article}"
};
update2.url = (args, options) => {
  if (typeof args === "string" || typeof args === "number") {
    args = { article: args };
  }
  if (typeof args === "object" && !Array.isArray(args) && "id" in args) {
    args = { article: args.id };
  }
  if (Array.isArray(args)) {
    args = {
      article: args[0]
    };
  }
  args = applyUrlDefaults(args);
  const parsedArgs = {
    article: typeof args.article === "object" ? args.article.id : args.article
  };
  return update2.definition.url.replace("{article}", parsedArgs.article.toString()).replace(/\/+$/, "") + queryParams(options);
};
update2.put = (args, options) => ({
  url: update2.url(args, options),
  method: "put"
});
update2.patch = (args, options) => ({
  url: update2.url(args, options),
  method: "patch"
});
var updateForm2 = (args, options) => ({
  action: update2.url(args, {
    [options?.mergeQuery ? "mergeQuery" : "query"]: {
      _method: "PUT",
      ...options?.query ?? options?.mergeQuery ?? {}
    }
  }),
  method: "post"
});
updateForm2.put = (args, options) => ({
  action: update2.url(args, {
    [options?.mergeQuery ? "mergeQuery" : "query"]: {
      _method: "PUT",
      ...options?.query ?? options?.mergeQuery ?? {}
    }
  }),
  method: "post"
});
updateForm2.patch = (args, options) => ({
  action: update2.url(args, {
    [options?.mergeQuery ? "mergeQuery" : "query"]: {
      _method: "PATCH",
      ...options?.query ?? options?.mergeQuery ?? {}
    }
  }),
  method: "post"
});
update2.form = updateForm2;
var destroy2 = (args, options) => ({
  url: destroy2.url(args, options),
  method: "delete"
});
destroy2.definition = {
  methods: ["delete"],
  url: "/admin/articles/{article}"
};
destroy2.url = (args, options) => {
  if (typeof args === "string" || typeof args === "number") {
    args = { article: args };
  }
  if (typeof args === "object" && !Array.isArray(args) && "id" in args) {
    args = { article: args.id };
  }
  if (Array.isArray(args)) {
    args = {
      article: args[0]
    };
  }
  args = applyUrlDefaults(args);
  const parsedArgs = {
    article: typeof args.article === "object" ? args.article.id : args.article
  };
  return destroy2.definition.url.replace("{article}", parsedArgs.article.toString()).replace(/\/+$/, "") + queryParams(options);
};
destroy2.delete = (args, options) => ({
  url: destroy2.url(args, options),
  method: "delete"
});
var destroyForm2 = (args, options) => ({
  action: destroy2.url(args, {
    [options?.mergeQuery ? "mergeQuery" : "query"]: {
      _method: "DELETE",
      ...options?.query ?? options?.mergeQuery ?? {}
    }
  }),
  method: "post"
});
destroyForm2.delete = (args, options) => ({
  action: destroy2.url(args, {
    [options?.mergeQuery ? "mergeQuery" : "query"]: {
      _method: "DELETE",
      ...options?.query ?? options?.mergeQuery ?? {}
    }
  }),
  method: "post"
});
destroy2.form = destroyForm2;
var articles = {
  index: index2,
  update: update2,
  destroy: destroy2
};
var articles_default = articles;

// resources/js/routes/admin/admin/comments/index.ts
var destroy3 = (args, options) => ({
  url: destroy3.url(args, options),
  method: "delete"
});
destroy3.definition = {
  methods: ["delete"],
  url: "/admin/comments/{comment}"
};
destroy3.url = (args, options) => {
  if (typeof args === "string" || typeof args === "number") {
    args = { comment: args };
  }
  if (typeof args === "object" && !Array.isArray(args) && "id" in args) {
    args = { comment: args.id };
  }
  if (Array.isArray(args)) {
    args = {
      comment: args[0]
    };
  }
  args = applyUrlDefaults(args);
  const parsedArgs = {
    comment: typeof args.comment === "object" ? args.comment.id : args.comment
  };
  return destroy3.definition.url.replace("{comment}", parsedArgs.comment.toString()).replace(/\/+$/, "") + queryParams(options);
};
destroy3.delete = (args, options) => ({
  url: destroy3.url(args, options),
  method: "delete"
});
var destroyForm3 = (args, options) => ({
  action: destroy3.url(args, {
    [options?.mergeQuery ? "mergeQuery" : "query"]: {
      _method: "DELETE",
      ...options?.query ?? options?.mergeQuery ?? {}
    }
  }),
  method: "post"
});
destroyForm3.delete = (args, options) => ({
  action: destroy3.url(args, {
    [options?.mergeQuery ? "mergeQuery" : "query"]: {
      _method: "DELETE",
      ...options?.query ?? options?.mergeQuery ?? {}
    }
  }),
  method: "post"
});
destroy3.form = destroyForm3;
var comments = {
  destroy: destroy3
};
var comments_default = comments;

// resources/js/routes/admin/admin/index.ts
var admin = {
  comments: comments_default
};
var admin_default = admin;

// resources/js/routes/adminRoutes.ts
var adminRoutes = {
  authors: authors_default,
  articles: articles_default,
  admin: admin_default
};
var adminRoutes_default = adminRoutes;
export {
  adminRoutes_default as default
};
