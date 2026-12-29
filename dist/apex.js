/*! `apex` grammar compiled for Highlight.js 11.13.0 */
"use strict";
var hljsApex = (function () {

  /*
  Language: Apex
  Author: David Schach <dschach@x2od.com>
  Category: Salesforce, Force.com, Salesforce Platform, Einstein 1 Platform
  Website: https://developer.salesforce.com/
  */

  /** @type LanguageFn */
  function hljsApex(hljs) {
    const regex = hljs.regex;

    /* ---------------------------------------------------------------- LISTS */

    // An entry can end with a relevance weight, such as `Slack|8`. Highlight.js
    // reads the weight in `keywords`. In a regular expression, `|` means "or", so
    // use `words()` to put a list into a rule.

    // keyword
    const KEYWORD_LIST = [
      'try',
      'catch',
      'finally',
      'get',
      'set',
      'put',
      'if',
      'for',
      'else',
      'do',
      'while',
      'continue',
      'break',
      'implements',
      'extends',
      'return',
      'throw',
      'when',
      'new'
    ];

    const LANGUAGE_VAR_LIST = ['instanceof', 'super', 'this'];

    // keyword
    const ACCESS_MODIFIER_LIST = [
      'abstract',
      'final',
      'global',
      'override',
      'private',
      'protected',
      'public',
      'static',
      'testMethod',
      'transient',
      'virtual',
      'webservice'
    ];

    const TYPES = [
      'anytype|0',
      'blob|0',
      'boolean|0',
      'byte|0',
      'currency|0',
      'date|0',
      'datetime|0',
      'decimal|0',
      'double|0',
      'enum|0',
      'float|0',
      'integer|0',
      'long|0',
      'object|0',
      'pagereference|8',
      'selectoption|8',
      'short|0',
      'sobject|10',
      'string|0',
      'time|0',
      'void|0'
    ];

    const DMLS = [
      'insert',
      'update',
      'upsert',
      'delete',
      'undelete',
      'merge',
      'convertLead'
    ];

    const NAMESPACE_LIST = [
      //'ApexPages', // also a System class
      'AppLauncher',
      'Approval',
      'Auth',
      'Cache',
      'Canvas',
      'ChatterAnswers',
      'CommerceOrders',
      'fsccashflow',
      'CommercePayments',
      'ConnectApi',
      'Context',
      'Database',
      'Datacloud',
      'DataRetrieval',
      'DataSource',
      'Dataweave',
      'Dom',
      'EventBus',
      'ExternalService',
      'Flow',
      'FormulaEval',
      'Functions',
      'id_verification',
      'industriesDigitalLending',
      'Invocable',
      'KbManagement',
      'LxScheduler',
      'Messaging',
      'Metadata',
      'Pref_center',
      'Process',
      'QuickAction',
      'Reports',
      'RichMessaging',
      'Schema', // also a System class
      'Search',
      'Sfc',
      'Sfdc_Checkout',
      'IndustriesNlpSvc',
      'PlaceQuote',
      'Sfdc_Enablement',
      'Sfdc_surveys',
      'Site',
      'Slack|8',
      'Support',
      'System|0',
      'TerritoryMgmt',
      'TxnSecurity',
      'UserProvisioning',
      'VisualEditor',
      'Wave'
    ];

    const SYSTEM_CLASSES = [
      //'AccessLevel',
      'Address',
      'Answers',
      'ApexPages',
      'Approval',
      'Assert',
      'AsyncInfo',
      'AsyncOptions',
      'BusinessHours',
      'Cases',
      'Collator',
      'Compression',
      'Continuation',
      'Cookie',
      'Crypto',
      'Database',
      'Date',
      'Datetime',
      'Decimal',
      'Dom',
      'Domain',
      'DomainCreator',
      'DomainParser',
      'EmailMessages',
      'EncodingUtil',
      'EventBus',
      'Exception',
      'FeatureManagement',
      'FlexQueue',
      'Formula',
      'FormulaRecalcFieldError',
      'FormulaRecalcResult',
      'Http',
      'HttpRequest',
      'HttpResponse',
      'Ideas',
      'IsvPartners',
      'JSON',
      'JSONGenerator',
      'JSONParser',
      'Label',
      'Limits',
      'Location',
      'Matcher',
      'Math',
      'Messaging',
      'MultiStaticResourceCalloutMock',
      'Network',
      'OrgLimit',
      'OrgLimits',
      'Packaging',
      'PageReference',
      'Pattern',
      'QueueableDuplicateSignature',
      'QueueableDuplicateSignature.Builder',
      'QuickAction',
      'Request',
      'ResetPasswordResult',
      'RestContext',
      'RestRequest',
      'RestResponse',
      //'Schema',
      'Search',
      'Security',
      'SelectOption|8',
      'Site',
      'SObject',
      'SObjectAccessDecision',
      'StaticResourceCalloutMock',
      'Test',
      'TimeZone',
      //'Trigger', // handled separately
      'Type',
      'URL',
      'UserInfo',
      'UserManagement',
      'UUID',
      'Version',
      'WebServiceCallout',
      'XmlStreamReader',
      'XmlStreamWriter'
    ];

    const SYSTEM_ENUMS = [
      'AccessType',
      'AccessLevel',
      'CallbackStatus',
      'DomainType',
      'JSONToken',
      'LoggingLevel',
      'Quiddity|10',
      'TriggerOperation',
      'operationType'
    ];

    const LITERALS_LIST = ['false', 'true', 'null'];

    const SOQL_KEYWORDS = [
      // * orange italic
      'ABOVE_OR_BELOW',
      'ABOVE',
      'ACTIVE',
      'ADVANCED',
      'ALL',
      'ANY',
      'ARRAY',
      'AS',
      'ASC',
      'BELOW',
      'CATEGORY',
      'CONTAINS',
      'CUSTOM',
      'DATA',
      'DESC',
      'DIVISION',
      'ELSE',
      'END',
      'FIND',
      'FROM',
      'METADATA',
      'NETWORK',
      'ON',
      'PricebookId',
      'RETURNING',
      'ROLLUP',
      'ROWS',
      'SEARCH',
      'SELECT',
      'SNIPPET',
      'SORT',
      'SPELL_CORRECTION',
      'STANDARD',
      'THEN',
      'USING',
      'WHEN',
      'WHERE',
      'WITH',
      'SCOPE',
      'Delegated',
      'Everything',
      'Mine',
      'My_Territory',
      'My_Team_Territory',
      'Team'
      /* /USING\s+SCOPE\s*(Delegated|Everything|Mine|My_Territory|My_Team_Territory|Team)/, */
    ];

    const SOQL_OPERATORS = [
      // * orange italic
      'AND',
      'AT',
      'FIRST',
      'FOR',
      'HAVING',
      'IN',
      'LAST',
      'LIKE',
      'LIMIT',
      'LISTVIEW',
      'NOT',
      'NULLS',
      'OFFSET',
      'OR',
      'REFERENCE',
      'TRACKING',
      'TYPEOF',
      'UPDATE',
      'VIEW',
      'VIEWSTAT'
    ];

    const SOQL_FUNCTIONS = [
      // * blue italic
      'AVG',
      'convertCurrency',
      'convertTimezone',
      'COUNT_DISTINCT',
      'COUNT',
      'DISTANCE',
      'EXCLUDES',
      'FIELDS',
      'FORMAT',
      'GEOLOCATION',
      'GROUPING',
      'ROLLUP',
      'CUBE',
      'INCLUDES',
      'MAX',
      'MIN',
      'SUM',
      'toLabel',
      'USER_MODE',
      'SYSTEM_MODE',
      'SECURITY_ENFORCED'
    ];

    const SOQL_DATE_SELECT_FUNCTIONS = [
      'CALENDAR_MONTH',
      'CALENDAR_QUARTER',
      'CALENDAR_YEAR',
      'DAY_IN_MONTH',
      'DAY_IN_WEEK',
      'DAY_IN_YEAR',
      'DAY_ONLY',
      'FISCAL_MONTH',
      'FISCAL_QUARTER',
      'FISCAL_YEAR',
      'HOUR_IN_DAY',
      'WEEK_IN_MONTH',
      'WEEK_IN_YEAR'
    ];

    // Tags of ApexDoc (Salesforce) and ApexDox (VS Code extension). They end the
    // code of an `@example`. An annotation in the code, such as `@IsTest`, does not.
    const DOC_TAGS = [
      'author',
      'deprecated',
      'description',
      'example',
      'exception',
      'group',
      'group-content',
      'hidden',
      'param',
      'return',
      'returns',
      'see',
      'since',
      'throws',
      'version'
    ];

    /* -------------------------------------------------------------- HELPERS */

    /**
     * Makes a regular expression source that matches 1 whole word of the lists.
     *
     * @param {...string[]} lists
     * @returns {string}
     */
    function words(...lists) {
      const names = lists
        .flat()
        .map((name) => name.split('|')[0].replace(/[\\.]/g, '\\$&'));
      return `\\b(?:${names.join('|')})\\b`;
    }

    // The language is not case-sensitive, so `a-z` matches capital letters too.
    const IDENT = '[a-z]\\w*';
    // The limit keeps the time short for a long run of names and dots.
    const DOTTED_IDENT = `${IDENT}(?:\\.${IDENT}){0,5}`;
    const SPACE = /\s+/;
    const PARENS_AHEAD = /(?=\s*\()/;

    // Words that come before a name but are not the type of that name, as in
    // `return total;`, `insert accounts;`, and `new Account(`
    const NOT_TYPES = [
      ...KEYWORD_LIST,
      ...LANGUAGE_VAR_LIST,
      ...DMLS,
      ...LITERALS_LIST
    ];
    const DECLARATION_WORDS = [
      'as',
      'class',
      'inherited',
      'interface',
      'enum',
      'on',
      'sharing',
      'switch',
      'trigger',
      'with',
      'without'
    ];
    const NOT_RESERVED = `(?!${words(NOT_TYPES, ACCESS_MODIFIER_LIST, DECLARATION_WORDS)})`;

    // The start of a name that is not a reserved word and does not follow a dot
    const NAME = `\\b(?<!\\.)${NOT_RESERVED}${IDENT}`;

    const KEYWORDS = {
      $pattern: /(?<!\.)\b[a-zA-Z]\w*/,
      keyword: [...KEYWORD_LIST, ...ACCESS_MODIFIER_LIST, ...DMLS],
      'variable.language': LANGUAGE_VAR_LIST,
      type: TYPES,
      literal: LITERALS_LIST
    };

    /* --------------------------------------------- PUNCTUATION AND OPERATORS */

    const DOT = { scope: 'punctuation', match: /(?<!\?)\./, relevance: 0 };
    const COMMA = { scope: 'punctuation', match: /,/, relevance: 0 };
    const PARENS = { scope: 'punctuation', match: /[()]/, relevance: 0 };
    const BRACKETS = { scope: 'punctuation', match: /[[\]]/, relevance: 0 };
    const SEMICOLON = { scope: 'punctuation', match: /;/, relevance: 0 };
    const CURLIES = { scope: 'punctuation', match: /[{}]/, relevance: 0 };

    const OPERATORS = {
      scope: 'operator',
      match: regex.either(
        /\?\.|\?\?/, // null-safe navigation and null coalescing
        /=>/, // map entry
        /[=!]==?|<>(?!\()/, // equality
        /<<=?|>>>?=?/, // shift
        /<=?|>=?/, // relational
        /&&|\|\|/, // logical
        /\+\+|--/, // increment and decrement
        /\*(?!\/)=?|[-+/%&|^]=?/, // arithmetic, bitwise, and compound assignment
        /[=!~?:]/ // assignment, negation, ternary, and the `:` of a loop
      ),
      relevance: 0
    };

    /* ------------------------------------------------------------- LITERALS */

    // `-5` is a negative number after an operator, a bracket, a comma, or
    // `return`. In `a -5` and `a-5`, the `-` is an operator.
    const NEGATIVE_SIGN = /(?:-(?<=(?:[=(,[{?:+*/%<>&|!]|\breturn)\s*-))?/;
    const NUMBERS = {
      scope: 'number',
      match: regex.either(
        /\b0x[\da-f_]+l?\b/, // hexadecimal
        /\b0b[01_]+l?\b/, // binary
        regex.concat(
          NEGATIVE_SIGN,
          /(?:\b\d+(?:\.\d+)?|(?<![\w)\]])\.\d+)(?:e[-+]?\d+)?[dflm]?\b/
        )
      ),
      relevance: 0
    };

    const ESCAPE = { scope: 'char.escape', match: /\\[\s\S]/, relevance: 0 };

    // `${name}`, for String.template()
    const TEMPLATE_VARIABLE = {
      scope: 'subst',
      match: /\$\{[^{}'\n]*\}/,
      relevance: 0
    };

    // `$${name}` is the text `${name}`, not a variable
    const TEMPLATE_ESCAPE = {
      scope: 'char.escape',
      match: /\$\$(?=\{)/,
      relevance: 0
    };

    const BLOCK_STRING = {
      scope: 'string',
      begin: /'''/,
      end: /'''/,
      contains: [ESCAPE, TEMPLATE_ESCAPE, TEMPLATE_VARIABLE],
      relevance: 0
    };

    // The closing quote must be on the same line.
    const STRING = {
      scope: 'string',
      begin: /'(?=(?:[^'\\\n]|\\.)*')/,
      end: /'/,
      contains: [ESCAPE, TEMPLATE_ESCAPE, TEMPLATE_VARIABLE],
      relevance: 0
    };

    const STRINGS = [BLOCK_STRING, STRING];

    /* ---------------------------------------------------------------- TYPES */

    const BUILT_IN_NAMES = words(NAMESPACE_LIST, SYSTEM_CLASSES, SYSTEM_ENUMS);
    const NOT_AFTER_DOT = /(?<!\.)/;

    // A built-in name and the member after it. The order is important.
    const NAMESPACES = [
      {
        // `System.LoggingLevel.ERROR`
        match: [
          /(?<!\.)\bSystem/,
          /\./,
          words(SYSTEM_ENUMS),
          /\./,
          `${IDENT}\\b(?!\\s*[.(])`
        ],
        scope: {
          1: 'built_in',
          2: 'punctuation',
          3: 'type',
          4: 'punctuation',
          5: 'variable.constant'
        },
        relevance: 5
      },
      {
        // `LoggingLevel.ERROR`
        match: [
          regex.concat(NOT_AFTER_DOT, words(SYSTEM_ENUMS)),
          /\./,
          `${IDENT}\\b(?!\\s*[.(])`
        ],
        scope: { 1: 'built_in', 2: 'punctuation', 3: 'variable.constant' },
        relevance: 0
      },
      {
        // `Trigger.new`, `Trigger.operationType`
        match: [
          /(?<!\.)\bTrigger/,
          /\./,
          /(?:isExecuting|isInsert|isUpdate|isDelete|isBefore|isAfter|isUndelete|newMap|new|oldMap|old|size|operationType)\b/
        ],
        scope: { 1: 'built_in', 2: 'punctuation', 3: 'type' },
        relevance: 10
      },
      {
        // `Database.insert(`, `Test.startTest(`
        match: [
          regex.concat(NOT_AFTER_DOT, words(SYSTEM_CLASSES, SYSTEM_ENUMS)),
          /\./,
          IDENT,
          PARENS_AHEAD
        ],
        scope: { 1: 'built_in', 2: 'punctuation', 3: 'title.function.invoke' },
        relevance: 3
      },
      {
        // `System.debug(`, `System.assert(`. A method of a namespace is a keyword.
        match: [
          regex.concat(NOT_AFTER_DOT, words(NAMESPACE_LIST)),
          /\./,
          IDENT,
          PARENS_AHEAD
        ],
        scope: { 1: 'built_in', 2: 'punctuation', 3: 'keyword' },
        relevance: 3
      },
      {
        // `System.URL.getCurrentRequestUrl()`, `ApexPages.StandardController`
        match: [
          regex.concat(
            NOT_AFTER_DOT,
            regex.either(
              `${BUILT_IN_NAMES}(?=\\.${IDENT}\\.)`,
              words(SYSTEM_CLASSES)
            )
          ),
          /\./,
          `(?!class\\b)${IDENT}`
        ],
        scope: { 1: 'built_in', 2: 'punctuation', 3: 'type' },
        relevance: 0
      },
      {
        // `System.TriggerOperation`, `Schema.RecordTypeInfo`
        match: [
          regex.concat(NOT_AFTER_DOT, words(NAMESPACE_LIST)),
          /\./,
          `(?!class\\b)${IDENT}`
        ],
        scope: { 1: 'built_in', 2: 'punctuation', 3: 'keyword' },
        relevance: 0
      }
    ];

    // The characters between `<` and the last `>` of `Map<Id, List<Account>>`.
    // The limit keeps the time short for a long line of `<` characters.
    const TYPE_ARGS_AHEAD = /<(?=[\w\s.,<>[\]]{1,500}>)/;

    const TYPE_NAME = { scope: 'type', match: IDENT, relevance: 0 };

    // `RecordTypeInfo` is a type in `Map<Id, Schema.RecordTypeInfo>`. In other
    // places it is a keyword.
    const NAMESPACES_IN_TYPE_ARGS = NAMESPACES.map((mode) =>
      mode.scope[3] === 'keyword' ?
        { ...mode, scope: { ...mode.scope, 3: 'type' } }
      : mode
    );

    // `<Id, List<Account>>`
    const TYPE_ARGS = {
      begin: regex.concat(TYPE_ARGS_AHEAD, /(?<=\w<|\w\s+<(?=\S))/),
      beginScope: 'punctuation',
      end: />/,
      endScope: 'punctuation',
      contains: [
        'self',
        ...NAMESPACES_IN_TYPE_ARGS,
        TYPE_NAME,
        DOT,
        COMMA,
        BRACKETS
      ],
      relevance: 0
    };

    // `List` in `List<Account>`
    const GENERIC_TYPE = {
      scope: 'type',
      match: `${NOT_AFTER_DOT.source}\\b${IDENT}(?=\\s*${TYPE_ARGS_AHEAD.source})(?=<|\\s+<\\S)`,
      relevance: 0
    };

    // Types that are in most Apex code. `new List<Id>{` is only in Apex.
    const COLLECTIONS = [
      {
        match: [/\bnew/, SPACE, /(?:List|Set|Map)(?=<[\w\s.,<>]{1,500}>\s*\{)/],
        scope: { 1: 'keyword', 3: 'type' },
        relevance: 5
      },
      {
        scope: 'type',
        match: /(?<!\.)\b(?:List|Set|Map)(?=<)/,
        relevance: 2
      }
    ];

    // `Account__c`, `Setting__mdt`: custom names are only in Salesforce.
    const CUSTOM_TYPE = {
      scope: 'type',
      match: /(?<!\.)\b[a-z]\w*__(?:c|e|mdt|x|b)\b(?=\s+[a-z])/,
      relevance: 8
    };

    const TYPE_PARTS = [
      TYPE_ARGS,
      GENERIC_TYPE,
      ...NAMESPACES,
      TYPE_NAME,
      DOT,
      COMMA,
      BRACKETS
    ];

    // `()` or `(Type name`: the start of a parameter list in a declaration
    const PARAMS_AHEAD =
      '(?=\\s*\\(\\s*(?:\\)|(?:final\\s+)?' +
      `${DOTTED_IDENT}(?:\\s*<[\\w\\s.,<>[\\]]*>)?(?:\\s*\\[\\s*\\])?\\s+[a-z]))`;

    // Types and declaration keywords of other languages. See ILLEGALS.
    const FOREIGN_TYPES =
      '\\b(?:bool|char|const|def|fn|func|function|int|let|struct|unsigned|var)\\b';
    const FOREIGN_IMPORTS =
      '\\b(?:import|include|namespace|package|require|using)\\b';

    // `Account` in `Account acct;`, `Account getAccount()`, `for (Account a : x)`
    const DECLARED_TYPE = {
      scope: 'type',
      match: regex.concat(
        // The first name in `merge account duplicate;` and in
        // `upsert as user accounts Key__c;` is not a type.
        '\\b(?<!\\b(?:merge|upsert)\\s(?:as\\s(?:user|system)\\s)?)',
        `${NOT_RESERVED}(?!${FOREIGN_TYPES})${IDENT}\\b`,
        `(?=(?:\\.${IDENT}){0,5}(?:\\s*\\[\\s*\\])?\\s+${IDENT}`,
        `(?:\\s*(?:=(?![=>])|[;:,){])|${PARAMS_AHEAD}))`
      ),
      relevance: 1
    };

    // The position right after a type, as in `Account |acct` and `List<Id> |ids`.
    // The type must be on the same line, so that the last word of a `//` comment
    // is not a type.
    const AFTER_TYPE = `(?<=(?:\\w|[\\w>\\]]>|\\])[ \\t]+)(?<!${words(NOT_TYPES, DECLARATION_WORDS)}[ \\t]+)`;

    // `acct` in `Account acct;`, and `total` in `total = 5;`
    const VARIABLE_NAME = {
      scope: 'variable',
      match: regex.either(
        // `Id` is always a type, as in `new Account(Id = accountId)`.
        `\\b(?!id\\b)${NAME}(?=\\s*=(?![=>]))`,
        `\\b(?=[a-z])${AFTER_TYPE}${NOT_RESERVED}${IDENT}(?=\\s*[;:,)])`
      ),
      relevance: 0
    };

    // `new Account(`, `new Database.DMLOptions()`, `acct instanceof Account`
    const TYPE_AFTER_KEYWORD = [
      {
        // `new Database.DMLOptions()`
        match: [
          /\bnew/,
          SPACE,
          regex.concat(words(SYSTEM_CLASSES, SYSTEM_ENUMS), /(?=\.)/),
          /\./,
          regex.concat(IDENT, PARENS_AHEAD)
        ],
        scope: {
          1: 'keyword',
          3: 'built_in',
          4: 'punctuation',
          5: 'title.function.invoke'
        }
      },
      {
        // `new System.HttpRequest()`
        match: [
          /\bnew/,
          SPACE,
          regex.concat(words(NAMESPACE_LIST), /(?=\.)/),
          /\./,
          regex.concat(IDENT, PARENS_AHEAD)
        ],
        scope: { 1: 'keyword', 3: 'built_in', 4: 'punctuation', 5: 'keyword' }
      },
      {
        // `new Outer.Inner()`
        match: [
          /\bnew/,
          SPACE,
          `${IDENT}(?=\\.)`,
          /\./,
          regex.concat(IDENT, PARENS_AHEAD)
        ],
        scope: {
          1: 'keyword',
          3: 'title.class',
          4: 'punctuation',
          5: 'title.function.invoke'
        }
      },
      {
        match: [
          /\b(?:new|instanceof)/,
          SPACE,
          regex.concat(BUILT_IN_NAMES, /(?=\.)/),
          /\./,
          IDENT
        ],
        scope: { 1: 'keyword', 3: 'built_in', 4: 'punctuation', 5: 'type' }
      },
      {
        match: [/\b(?:new|instanceof)/, SPACE, `${IDENT}(?=\\.)`, /\./, IDENT],
        scope: { 1: 'keyword', 3: 'type', 4: 'punctuation', 5: 'type' }
      },
      {
        match: [/\b(?:new|instanceof)/, SPACE, IDENT],
        scope: { 1: 'keyword', 3: 'type' }
      }
    ].map((mode) => ({ ...mode, relevance: 1 }));

    // `(Account) record`, `(List<Account>) Trigger.new`
    const CAST = {
      begin: regex.concat(
        /\((?<=(?:[=(,?:!&|+{]|\breturn)\s*\()/,
        `(?=\\s*${DOTTED_IDENT}(?:\\s*<[\\w\\s.,<>[\\]]*>)?(?:\\[\\])?\\s*\\)\\s*[\\w('[])`
      ),
      beginScope: 'punctuation',
      end: /\)/,
      endScope: 'punctuation',
      contains: TYPE_PARTS,
      relevance: 0
    };

    // `DmlException e` in a catch block
    const EXCEPTION = {
      match: [
        `\\b(?:${IDENT}\\.){0,5}\\w*Exception`,
        SPACE,
        `${IDENT}(?=\\s*[)=;])`
      ],
      scope: { 1: 'title.class', 3: 'variable' },
      relevance: 2
    };

    /* ------------------------------------------------------------- COMMENTS */

    // The inner rule reads a run of spaces in 1 step. Without it, the rules in
    // `hljs.COMMENT` read the run again from each space.
    const SPACES = { match: / +(?= )/, relevance: 0 };

    const COMMENT_LINE = hljs.COMMENT(/\/\//, /$/, {
      contains: [SPACES],
      relevance: 0
    });

    const DOC_TAG_NAME = `@(?:${DOC_TAGS.join('|')})\\b(?!-)`;

    // The `*` at the start of a comment line, inside code or a parameter list.
    // It keeps the color of the comment.
    const COMMENT_LEADER = {
      scope: 'comment',
      match: `^[ \\t]*\\*(?!\\/)(?![ \\t]*${DOC_TAG_NAME})`,
      relevance: 0
    };

    // A line that starts with `* ```` opens or closes a code fence of Markdown.
    // It is not Apex code. It stops before the end of the comment or of `{@code`.
    const DOC_FENCE = {
      scope: 'comment',
      match: /^[ \t]*\*[ \t]*```(?:(?!\*\/)[^\n}])*/,
      relevance: 0
    };

    // `{@code ...}` and `@example` get their contents below, after APEX_PARTS.
    // The scope lets a theme show this code in the same colors as other Apex.
    const DOC_CODE = {
      scope: 'code',
      begin: /(?=[^}])/,
      endsWithParent: true,
      excludeEnd: true,
      keywords: KEYWORDS,
      contains: [],
      relevance: 0
    };

    // The same, for code that starts with a tag, such as `<div>` or `<apex:page>`.
    // `<br>` is a line break of ApexDox, so it does not start HTML code.
    const DOC_MARKUP = {
      scope: 'code',
      begin: /(?=\s*(?:\*\s*)*<(?!br\b)[a-z!])/,
      endsWithParent: true,
      excludeEnd: true,
      subLanguage: 'xml',
      contains: [
        DOC_FENCE,
        COMMENT_LEADER,
        {
          // a tag of your own, such as `@custom`, at the start of a line
          scope: 'doctag',
          match: /(?<=^[ \t]*\*[ \t]*)@[a-z][\w-]*/,
          relevance: 0
        },
        {
          // `{!name}`: a `}` ends `{@code`, so match the `{` and `}` in pairs.
          begin: /\{/,
          end: /\}|(?=\*\/)/,
          skip: true,
          subLanguage: 'xml',
          contains: ['self', COMMENT_LEADER],
          relevance: 0
        }
      ],
      relevance: 0
    };

    // `(String street, String city)` or `(String, String)`
    const DOC_REFERENCE_PARAMS = [
      COMMENT_LEADER,
      {
        scope: 'variable',
        match: `\\b(?=[a-z])(?<=[\\w>\\]][ \\t]+)${IDENT}(?=\\s*[,)])`,
        relevance: 0
      },
      ...TYPE_PARTS
    ];

    const DOC_REFERENCES = [
      {
        // `@see Class#method(String name)`, `{@link #method(String)}`
        begin: [
          /@(?:see|link)/,
          /[ \t]+/,
          `(?:${IDENT}(?:\\.${IDENT}){0,5}?(?=[.#]))?`,
          /\.?/,
          `#?${IDENT}`,
          /[ \t]*\(/
        ],
        beginScope: {
          1: 'doctag',
          3: 'title.class',
          4: 'punctuation',
          5: 'title.function'
        },
        end: /\)|(?=\*\/)/,
        contains: DOC_REFERENCE_PARAMS,
        relevance: 0
      },
      {
        // `@see Class#member`, `{@link #member}`
        match: [
          /@(?:see|link)/,
          /[ \t]+/,
          `(?:${DOTTED_IDENT})?`,
          `#${IDENT}(?:\\[\\d+\\])?`
        ],
        scope: { 1: 'doctag', 3: 'title.class', 4: 'title.function' },
        relevance: 0
      },
      {
        // `@see Class`, `@see Class.method[3]`, `{@link Class.InnerClass}`
        match: [
          /@(?:see|link)/,
          /[ \t]+/,
          `${DOTTED_IDENT}(?:\\[\\d+\\])?(?![\\w:/@])`
        ],
        scope: { 1: 'doctag', 3: 'title.class' },
        relevance: 0
      },
      {
        match: [/@(?:throws|exception)/, /[ \t]+/, DOTTED_IDENT],
        scope: { 1: 'doctag', 3: 'title.class' },
        relevance: 0
      },
      {
        match: [/@param/, /[ \t]+/, IDENT],
        scope: { 1: 'doctag', 3: 'variable' },
        relevance: 0
      }
    ];

    // All other tags. The `@` of an email address is not a tag.
    const DOC_TAG = {
      scope: 'doctag',
      match: /(?<![\w.])@[a-z][\w-]*/,
      relevance: 0
    };

    const DOC_BRACE_TAGS = [
      {
        // `{@code ...}`
        begin: [/\{\s*/, /@code\b/],
        beginScope: { 2: 'doctag' },
        end: /\}|(?=\*\/)/,
        contains: [DOC_MARKUP, DOC_CODE],
        relevance: 0
      },
      {
        // `{@literal ...}`: the text has no other meaning.
        begin: [/\{\s*/, /@literal\b/],
        beginScope: { 2: 'doctag' },
        end: /\}|(?=\*\/)/,
        relevance: 0
      }
    ];

    const COMMENT_BLOCK = hljs.COMMENT(/\/\*/, /\*\//, {
      contains: [
        SPACES,
        DOC_FENCE,
        ...DOC_BRACE_TAGS,
        {
          // `@example`, alone on its line, with code below it. If `{@code` is on
          // the next line, the rule for `{@code` highlights the code.
          begin:
            /(?<![\w.])@example(?=[ \t]*$)(?![ \t]*\n[ \t]*(?:\*[ \t]*)?\{@)/,
          beginScope: 'doctag',
          end: `(?=^[ \\t]*(?:\\*[ \\t]*)?${DOC_TAG_NAME})|(?=\\*\\/)`,
          contains: [DOC_MARKUP, DOC_CODE],
          relevance: 0
        },
        ...DOC_REFERENCES,
        DOC_TAG,
        {
          // `[label](URL)`
          match: [/\[/, /[^[\]\n]+/, /\]\(/, /[^()\s]+/, /\)/],
          scope: { 2: 'string', 4: 'link' },
          relevance: 0
        },
        {
          scope: 'link',
          match: /https?:\/\/[-\w+&@#/%?=~|!:,.;]*[-\w+&@#/%=~|]/,
          relevance: 0
        },
        {
          scope: 'string',
          begin: /'''/,
          end: /'''|(?=\*\/)/,
          relevance: 0
        },
        {
          // The single quotes must be around a text, so that the apostrophe in
          // `don't` does not start a string.
          scope: 'string',
          match: /`[^`\n]+`|"[^"\n]*"|(?<!\w)'(?=[^\s'])[^'\n]*'(?!\w)/,
          relevance: 0
        },
        {
          // dates
          scope: 'literal',
          match: /\b(?:\d{4}-\d{1,2}-\d{1,2}|\d{1,2}\/\d{1,2}\/\d{4})\b/,
          relevance: 0
        },
        {
          // version numbers
          scope: 'number',
          match: /\b\d+\.\d+(?:\.\d+)?(?:-\w+)*\b/,
          relevance: 0
        }
      ],
      relevance: 0
    });

    const COMMENTS = [COMMENT_BLOCK, COMMENT_LINE];

    /* ---------------------------------------------------------------- SOQL */

    const SOQL_DATE_LITERALS = [
      {
        match: [
          /\b(?:(?:NEXT|LAST)_N_(?:DAY|WEEK|MONTH|QUARTER|YEAR|FISCAL_QUARTER|FISCAL_YEAR)S|N_(?:DAY|WEEK|MONTH|QUARTER|YEAR|FISCAL_QUARTER|FISCAL_YEAR)S_AGO)/,
          /\s*:\s*/,
          /\d+/
        ],
        scope: { 1: 'keyword', 2: 'operator', 3: 'number' },
        relevance: 8
      },
      {
        scope: 'keyword',
        match:
          /\b(?:NEXT|LAST|THIS)_(?:90_DAY|DAY|FISCAL_QUARTER|FISCAL_YEAR|MONTH|QUARTER|WEEK|YEAR)S?\b/,
        relevance: 8
      },
      { scope: 'keyword', match: /\b(?:TODAY|TOMORROW|YESTERDAY)\b/ }
    ];

    const SOQL_DATE = {
      scope: 'number',
      match:
        /\b\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[-+]\d{2}:\d{2})?)?\b/,
      relevance: 0
    };

    const APEX_CALL = {
      scope: 'title.function.invoke',
      match: `\\b${IDENT}(?=\\s*\\()`,
      relevance: 0
    };

    const BIND_PARTS = [
      ...STRINGS,
      NUMBERS,
      ...TYPE_AFTER_KEYWORD,
      TYPE_ARGS,
      ...NAMESPACES,
      APEX_CALL,
      { scope: 'literal', match: words(LITERALS_LIST), relevance: 0 },
      { scope: 'variable', match: IDENT, relevance: 0 },
      OPERATORS,
      DOT,
      COMMA
    ];
    const BIND_GROUPS = [
      [/\(/, /\)/],
      [/\[/, /\]/],
      [/\{/, /\}/]
    ].map(([begin, end]) => ({
      begin,
      beginScope: 'punctuation',
      end,
      endScope: 'punctuation',
      contains: ['self'],
      relevance: 0
    }));
    for (const group of BIND_GROUPS) {
      group.contains = [...BIND_GROUPS, ...BIND_PARTS];
    }

    // `:accountIds`, `:Trigger.newMap.keySet()`, `:new Set<Id>{ a, b }`. A chain of
    // calls can continue on the next line.
    const SOQL_BIND = {
      begin: /:\s*(?=[a-z('])(?!(?:LAST|NEXT)_N_)/,
      beginScope: 'operator',
      end: /(?=[,)\]]|\s(?!\s*\??\.))/,
      contains: [...BIND_GROUPS, ...BIND_PARTS],
      relevance: 0
    };

    // A comment can be before the first word of a query. The limits keep a text
    // with many comments that do not close from being slow.
    const SPACE_OR_COMMENTS =
      /\s*(?:(?:\/\/[^\n]{0,500}\n|\/\*(?:[^*]|\*(?!\/)){0,500}\*\/)\s*){0,50}/;

    // `(Id, Name WHERE Name = 'x')` after an object name. It gets its contents
    // below, after SOQL_QUERY.
    const SOSL_FIELDS = {
      begin: /\(/,
      beginScope: 'punctuation',
      end: /\)|(?=\])/,
      endScope: 'punctuation',
      relevance: 0
    };

    // `RETURNING Account(Id, Name), Contact`
    const SOSL_RETURNING = {
      begin: /(?<!\.)\bRETURNING(?=\s+[a-z])/,
      beginScope: 'keyword',
      end: /(?=[\];]|\b(?:WITH|LIMIT|UPDATE)\b)/,
      contains: [
        ...COMMENTS,
        SOSL_FIELDS,
        {
          scope: 'type',
          match: `\\b(?!(?:WITH|LIMIT|UPDATE)\\b)${IDENT}`,
          relevance: 0
        },
        COMMA
      ]
    };

    const SOQL_QUERY = {
      scope: 'soql',
      begin: regex.concat(
        /\[/,
        regex.lookahead(regex.concat(SPACE_OR_COMMENTS, /(?:SELECT|FIND)\b/))
      ),
      beginScope: 'punctuation',
      end: /\]/,
      endScope: 'punctuation',
      keywords: { literal: LITERALS_LIST },
      contains: [
        ...COMMENTS,
        COMMENT_LEADER,
        ...STRINGS,
        SOQL_DATE,
        ...SOQL_DATE_LITERALS,
        NUMBERS,
        SOQL_BIND,
        // 2 rules, because an optional dot between 2 names is slow
        {
          match: [/\bFROM/, SPACE, IDENT, /\./, IDENT],
          scope: { 1: 'keyword', 3: 'type', 4: 'punctuation', 5: 'type' }
        },
        {
          match: [/\bFROM/, SPACE, IDENT],
          scope: { 1: 'keyword', 3: 'type' }
        },
        SOSL_RETURNING,
        { scope: 'keyword', match: /\bSET\s+OPTIONS\b/ },
        {
          // The name in `WITH Name(key = value)`. The name in
          // `WITH SNIPPET (target_length = 120)` is a keyword.
          scope: 'title.function',
          match: `\\b(?!${words(SOQL_KEYWORDS, SOQL_OPERATORS)})${IDENT}(?=\\s*\\(\\s*${IDENT}\\s*=)`
        },
        {
          scope: 'title.function',
          match: regex.either(
            /\b(?:GROUP|ORDER)\s+BY\b/,
            /\bFORMULA(?=\s*\()/,
            `(?<!\\.)${words(SOQL_DATE_SELECT_FUNCTIONS, SOQL_FUNCTIONS)}`
          )
        },
        {
          scope: 'keyword',
          match: `(?<!\\.)${words(SOQL_KEYWORDS, SOQL_OPERATORS)}(?!\\.)`
        },
        OPERATORS,
        PARENS,
        COMMA,
        DOT
      ],
      relevance: 10
    };

    SOSL_FIELDS.contains = [
      SOSL_FIELDS,
      ...SOQL_QUERY.contains.filter((mode) => mode !== PARENS)
    ];

    // A text that is only a query, without `[` and `]`, for `language-soql` and
    // `language-sosl`. The query must be at the start of the text. `find(` is a
    // method, so `FIND` needs the start of a search term after it. This text can
    // also be SQL, so only the words of Salesforce have a relevance.
    const SOQL_TEXT = {
      scope: 'soql',
      begin: regex.concat(
        /(?<![\s\S])/,
        regex.lookahead(
          regex.concat(SPACE_OR_COMMENTS, /(?:SELECT\s|FIND\s*[{':])/)
        )
      ),
      endsWithParent: true, // to the end of the text
      keywords: { literal: LITERALS_LIST.map((word) => `${word}|0`) },
      contains: [
        SOQL_DATE_LITERALS[0], // `LAST_N_DAYS:30`
        {
          scope: 'title.function',
          match: /\b(?:USER_MODE|SYSTEM_MODE|SECURITY_ENFORCED)\b/,
          relevance: 5
        },
        ...[...SOQL_QUERY.contains, CURLIES, SEMICOLON].map((mode) => ({
          ...mode,
          relevance: 0
        })),
        // `Status__c`, `Owner__r`. It has no scope, the same as other fields.
        { match: /\b[a-z]\w*__(?:c|r|e|mdt|x|b)\b/, relevance: 5 }
      ],
      relevance: 0
    };

    /* --------------------------------------------------------- DECLARATIONS */

    /**
     * @param {string} name a regular expression for the annotation name
     * @param {number} relevance
     */
    const annotation = (name, relevance) => [
      {
        // `@SuppressWarnings('PMD')`. The parenthesis can be on the next line.
        scope: 'meta',
        begin: [`@${name}\\b`, /\s*/, /\(/],
        beginScope: { 3: 'punctuation' },
        end: /\)/,
        endScope: 'punctuation',
        keywords: { literal: LITERALS_LIST },
        contains: [
          ...COMMENTS,
          ...STRINGS,
          NUMBERS,
          { scope: 'keyword', match: `\\b${IDENT}\\b(?=\\s*=)`, relevance: 0 },
          OPERATORS,
          COMMA
        ],
        illegal: /"/,
        relevance
      },
      { scope: 'meta', match: `@${name}\\b`, relevance }
    ];

    // Annotations that are only in Apex
    const APEX_ANNOTATIONS =
      '(?:AuraEnabled|future|InvocableMethod|InvocableVariable|IsTest|NamespaceAccessible|RemoteAction|TestSetup|TestVisible)';

    const ANNOTATIONS = [
      ...annotation(APEX_ANNOTATIONS, 10),
      ...annotation(`(?!Override\\b)${IDENT}`, 0)
    ];

    // `trigger AccountTrigger on Account (before insert, after update)`
    const TRIGGER_DECLARATION = {
      begin: [/\btrigger/, SPACE, IDENT, SPACE, /on/, SPACE, IDENT, /\s*/, /\(/],
      beginScope: {
        1: 'keyword',
        3: 'title.class',
        5: 'operator',
        7: 'type',
        9: 'punctuation'
      },
      end: /\)/,
      endScope: 'punctuation',
      contains: [
        ...COMMENTS,
        {
          scope: 'keyword',
          match: /\b(?:before|after)\s+(?:insert|update|delete|undelete)\b/
        },
        COMMA
      ],
      relevance: 10
    };

    const CLASS_SHARING = {
      scope: 'keyword',
      match: /\b(?:with|without|inherited)\s+sharing\b/,
      relevance: 10
    };

    // `class Name extends Parent implements Database.Batchable<SObject>`
    const CLASS_DECLARATION = {
      begin: [/(?<!\.)\b(?:class|interface)/, SPACE, IDENT],
      beginScope: { 1: 'keyword', 3: 'title.class' },
      end: /(?=\{)/,
      contains: [
        ...COMMENTS,
        {
          scope: 'keyword',
          match: /\b(?:extends|implements)\b/,
          relevance: 0
        },
        TYPE_ARGS,
        { scope: 'built_in', match: `${IDENT}(?=\\.)`, relevance: 0 },
        { scope: 'title.class.inherited', match: IDENT, relevance: 0 },
        DOT,
        COMMA
      ],
      relevance: 3
    };

    const CONSTANT = { scope: 'variable.constant', match: IDENT, relevance: 0 };

    // `enum Season { WINTER, SPRING }`
    const ENUM_DECLARATION = {
      begin: [/\benum/, SPACE, IDENT, /\s*/, /\{/],
      beginScope: { 1: 'keyword', 3: 'title.class', 5: 'punctuation' },
      end: /\}/,
      endScope: 'punctuation',
      contains: [...COMMENTS, CONSTANT, COMMA],
      relevance: 0
    };

    // `(String name, List<Account> accounts)` in a declaration
    const PARAMS_DECLARATION = {
      scope: 'params',
      begin: /\(/,
      beginScope: 'punctuation',
      end: /\)/,
      endScope: 'punctuation',
      keywords: KEYWORDS,
      contains: [
        ...COMMENTS,
        ...ANNOTATIONS,
        { scope: 'keyword', match: /\bfinal\b/, relevance: 0 },
        {
          scope: 'variable',
          match: `\\b(?=[a-z])(?<=[\\w>\\]]\\s+)${IDENT}(?=\\s*[,)])`,
          relevance: 0
        },
        ...TYPE_PARTS
      ],
      endsParent: true,
      relevance: 0
    };

    // `getAccount` in `Account getAccount(Id accountId)`, and constructors
    const METHOD_DECLARATION = {
      begin: `\\b(?=[a-z])${AFTER_TYPE}${IDENT}\\b${PARAMS_AHEAD}`,
      beginScope: 'title.function',
      end: /(?=[^\s(])/,
      contains: [PARAMS_DECLARATION],
      relevance: 4
    };

    // `total { get; set; }`
    const PROPERTY = {
      scope: 'property',
      match: `${NAME}(?=\\s*\\{\\s*(?:(?:public|private|protected|global)\\s+)?(?:get|set)\\s*[;{])`,
      relevance: 5
    };

    /* ---------------------------------------------------------- STATEMENTS */

    const SWITCH = { scope: 'keyword', match: /\bswitch\s+on\b/, relevance: 5 };

    // `when 1, 2 {`, `when SPRING {`, `when Account acct {`, `when else {`
    const WHEN = {
      begin: /(?<!\.)\bwhen\b/,
      beginScope: 'keyword',
      end: /(?=[{;}])/,
      keywords: { literal: LITERALS_LIST },
      contains: [
        ...COMMENTS,
        ...STRINGS,
        NUMBERS,
        OPERATORS,
        { scope: 'keyword', match: /\belse\b/, relevance: 0 },
        { scope: 'literal', match: words(LITERALS_LIST), relevance: 0 },
        {
          match: [IDENT, SPACE, `${IDENT}(?=\\s*\\{)`],
          scope: { 1: 'type', 3: 'variable' },
          relevance: 0
        },
        { scope: 'type', match: `${IDENT}(?=\\.)`, relevance: 0 },
        CONSTANT,
        COMMA,
        DOT,
        PARENS
      ],
      relevance: 0
    };

    // `update as user accounts;`
    const DML_ACCESS = {
      scope: 'keyword',
      match: /\bas\s+(?:user|system)\b/,
      relevance: 5
    };

    const METHOD_CALL = [
      {
        scope: 'title.function.invoke',
        match: `(?=[a-z])(?<=\\.)${IDENT}(?=\\s*\\()`,
        relevance: 0
      },
      {
        scope: 'title.function.invoke',
        match: `${NAME}(?=\\s*\\()`,
        relevance: 0
      }
    ];

    // `Account.class`
    const CLASS_LITERAL = {
      scope: 'keyword',
      match: /(?=c)(?<=\.)class\b/,
      relevance: 0
    };

    // `Name` in `acct.Name`. Without this rule, a member with the name of a
    // keyword or a type, such as `record.Date`, gets the scope of that word.
    const MEMBERS = [
      {
        // `Status__c`, `Owner__r`: custom names are only in Salesforce.
        scope: 'property',
        match: /(?=[a-z])(?<=\.)[a-z]\w*__(?:c|r|e|mdt|x)\b/,
        relevance: 5
      },
      {
        scope: 'property',
        match: `(?=[a-z])(?<=\\.)${IDENT}`,
        relevance: 0
      }
    ];

    // `accountId` in `new Account(Id = accountId)`, `a` in `doWork(a)`, and `acct`
    // in `acct.Name`. A class name before a dot looks the same as a variable, so
    // it has this scope too. The words of other languages stay free for ILLEGALS.
    const LONE_NAME = {
      scope: 'variable',
      match: `(?!${words(TYPES)}|${FOREIGN_TYPES}|${FOREIGN_IMPORTS})${NAME}\\b(?!\\s*\\()`,
      relevance: 0
    };

    const SALESFORCE_ID = [
      {
        // `Id accountId`
        scope: 'type',
        match: /(?<!\.)\bId\b(?=[ \t]+[a-z]\w*[ \t]*[=;,):])/,
        relevance: 5
      },
      {
        scope: 'type',
        match: /(?<!\.)\bId\b/,
        relevance: 0
      }
    ];

    // Text that is not valid in Apex. Highlight.js uses this only to detect the
    // language of a text.
    const ILLEGALS = [
      /["`#\\$]/,
      /<\/|<!--/,
      /->|::|:=/,
      // Not `\s*`, which is slow for a long run of blank lines
      `^[ \\t]*${FOREIGN_IMPORTS}\\s`,
      `${FOREIGN_TYPES}\\s+[a-z_]`,
      /@Override\b/,
      /<>\(/, // `new ArrayList<>()`
      /\}\s*=(?!=)/, // `{ get; set; } = value;`
      /(?<!\w)_\w/
    ];

    /* ------------------------------------------------------------- LANGUAGE */

    const APEX_PARTS = [
      ...ANNOTATIONS,
      ...STRINGS,
      NUMBERS,
      SOQL_QUERY,
      TRIGGER_DECLARATION,
      CLASS_SHARING,
      CLASS_DECLARATION,
      ENUM_DECLARATION,
      SWITCH,
      WHEN,
      DML_ACCESS,
      COLLECTIONS[0],
      ...TYPE_AFTER_KEYWORD,
      CAST,
      EXCEPTION,
      TYPE_ARGS,
      COLLECTIONS[1],
      GENERIC_TYPE,
      METHOD_DECLARATION,
      PROPERTY,
      ...NAMESPACES,
      CLASS_LITERAL,
      CUSTOM_TYPE,
      SALESFORCE_ID[0],
      DECLARED_TYPE,
      VARIABLE_NAME,
      ...METHOD_CALL,
      ...MEMBERS,
      SALESFORCE_ID[1],
      LONE_NAME,
      OPERATORS,
      PARENS,
      BRACKETS,
      COMMA,
      SEMICOLON,
      DOT
    ];

    // Code in a comment. A `}` ends `{@code`, so match the `{` and `}` in pairs.
    const DOC_BLOCK = {
      begin: /\{/,
      beginScope: 'punctuation',
      end: /\}|(?=\*\/)/,
      endScope: 'punctuation',
      keywords: KEYWORDS,
      relevance: 0
    };
    DOC_CODE.contains = [
      DOC_FENCE,
      COMMENT_LEADER,
      ...DOC_BRACE_TAGS,
      {
        // `{@link Foo}` in code. An annotation after a `{` is not a tag.
        begin: `\\{(?=@(?!${APEX_ANNOTATIONS}\\b)[a-z])`,
        end: /\}|(?=\*\/)/,
        contains: [...DOC_REFERENCES, DOC_TAG],
        relevance: 0
      },
      // `<br>` tags for ApexDox
      { scope: 'comment', match: /<br\s*\/?>/, relevance: 0 },
      hljs.COMMENT(/\/\//, /$|(?=\*\/)/, { contains: [SPACES], relevance: 0 }),
      ...APEX_PARTS,
      DOC_BLOCK
    ];
    DOC_BLOCK.contains = DOC_CODE.contains;

    return {
      name: 'Apex',
      aliases: ['apex', 'lightning', 'soql', 'sosl'],
      case_insensitive: true, // language is case-insensitive
      keywords: KEYWORDS,
      illegal: ILLEGALS,
      contains: [SOQL_TEXT, ...COMMENTS, ...APEX_PARTS, CURLIES]
    };
  }

  return hljsApex;

})();
hljs.registerLanguage('apex', hljsApex);
