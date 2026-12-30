const writeControlSchema = {
  type: "object" as const,
  properties: {
    requiredRevisionId: { type: "string" },
    targetRevisionId: { type: "string" },
    writeMode: {
      type: "string",
      enum: ["WRITE_MODE_UNSPECIFIED", "EDIT", "SUGGEST"],
    },
  },
};

const replaceAllTextResponseSchema = {
  type: "object" as const,
  properties: {
    occurrencesChanged: { type: "integer" },
  },
};

const createFootnoteResponseSchema = {
  type: "object" as const,
  properties: {
    footnoteId: { type: "string" },
  },
};

const createFooterResponseSchema = {
  type: "object" as const,
  properties: {
    footerId: { type: "string" },
  },
};

const insertInlineImageResponseSchema = {
  type: "object" as const,
  properties: {
    objectId: { type: "string" },
  },
};

const createNamedRangeResponseSchema = {
  type: "object" as const,
  properties: {
    namedRangeId: { type: "string" },
  },
};

const rgbColorSchema = {
  type: "object" as const,
  properties: {
    blue: { type: "number" },
    green: { type: "number" },
    red: { type: "number" },
  },
};

const colorSchema = {
  type: "object" as const,
  properties: {
    rgbColor: rgbColorSchema,
  },
};

const optionalColorSchema = {
  type: "object" as const,
  properties: {
    color: colorSchema,
  },
};

const headingLinkSchema = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    tabId: { type: "string" },
  },
};

const bookmarkLinkSchema = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    tabId: { type: "string" },
  },
};

const linkSchema = {
  type: "object" as const,
  properties: {
    bookmark: bookmarkLinkSchema,
    bookmarkId: { type: "string" },
    heading: headingLinkSchema,
    headingId: { type: "string" },
    tabId: { type: "string" },
    url: { type: "string" },
  },
};

const weightedFontFamilySchema = {
  type: "object" as const,
  properties: {
    fontFamily: { type: "string" },
    weight: { type: "integer" },
  },
};

const dimensionSchema = {
  type: "object" as const,
  properties: {
    magnitude: { type: "number" },
    unit: { type: "string", enum: ["UNIT_UNSPECIFIED", "PT"] },
  },
};

const textStyleSchema = {
  type: "object" as const,
  properties: {
    backgroundColor: optionalColorSchema,
    baselineOffset: {
      type: "string",
      enum: ["BASELINE_OFFSET_UNSPECIFIED", "NONE", "SUPERSCRIPT", "SUBSCRIPT"],
    },
    bold: { type: "boolean" },
    fontSize: dimensionSchema,
    foregroundColor: optionalColorSchema,
    italic: { type: "boolean" },
    link: linkSchema,
    smallCaps: { type: "boolean" },
    strikethrough: { type: "boolean" },
    underline: { type: "boolean" },
    weightedFontFamily: weightedFontFamilySchema,
  },
};

const dropdownPropertiesSuggestionStateSchema = {
  type: "object" as const,
  properties: {
    selectedOptionIdSuggested: { type: "boolean" },
  },
};

const dropdownPropertiesSchema = {
  type: "object" as const,
  properties: {
    displayValue: { type: "string" },
    dropdownDefinitionId: { type: "string" },
    selectedOptionId: { type: "string" },
  },
};

const suggestedDropdownPropertiesSchema = {
  type: "object" as const,
  properties: {
    dropdownProperties: dropdownPropertiesSchema,
    dropdownPropertiesSuggestionState: dropdownPropertiesSuggestionStateSchema,
  },
};

const textStyleSuggestionStateSchema = {
  type: "object" as const,
  properties: {
    backgroundColorSuggested: { type: "boolean" },
    baselineOffsetSuggested: { type: "boolean" },
    boldSuggested: { type: "boolean" },
    fontSizeSuggested: { type: "boolean" },
    foregroundColorSuggested: { type: "boolean" },
    italicSuggested: { type: "boolean" },
    linkSuggested: { type: "boolean" },
    smallCapsSuggested: { type: "boolean" },
    strikethroughSuggested: { type: "boolean" },
    underlineSuggested: { type: "boolean" },
    weightedFontFamilySuggested: { type: "boolean" },
  },
};

const suggestedTextStyleSchema = {
  type: "object" as const,
  properties: {
    textStyle: textStyleSchema,
    textStyleSuggestionState: textStyleSuggestionStateSchema,
  },
};

const dropdownSchema = {
  type: "object" as const,
  properties: {
    dropdownId: { type: "string" },
    dropdownProperties: dropdownPropertiesSchema,
    suggestedDeletionIds: { type: "array", items: { type: "string" } },
    suggestedDropdownPropertiesChanges: {
      type: "object",
      additionalProperties: suggestedDropdownPropertiesSchema,
    },
    suggestedInsertionIds: { type: "array", items: { type: "string" } },
    suggestedTextStyleChanges: {
      type: "object",
      additionalProperties: suggestedTextStyleSchema,
    },
    textStyle: textStyleSchema,
  },
};

const insertDropdownResponseSchema = {
  type: "object" as const,
  properties: {
    dropdown: dropdownSchema,
  },
};

const postAuthorSchema = {
  type: "object" as const,
  properties: {
    anonymous: { type: "boolean" },
    displayName: { type: "string" },
    me: { type: "boolean" },
    user: { type: "string" },
  },
};

const postSchema = {
  type: "object" as const,
  properties: {
    assigneeEmail: { type: "string" },
    author: postAuthorSchema,
    commentAction: {
      type: "string",
      enum: [
        "COMMENT_ACTION_TYPE_UNSPECIFIED",
        "NO_COMMENT_ACTION_CHANGE",
        "RESOLVE",
        "REOPEN",
      ],
    },
    content: { type: "string" },
    contentHtml: { type: "string" },
    createTime: { type: "string", format: "date-time" },
    deleted: { type: "boolean" },
    fromCopiedDocument: { type: "boolean" },
    fromDocumentComparison: { type: "boolean" },
    fromImportedDocument: { type: "boolean" },
    postId: { type: "string" },
    suggestionAction: {
      type: "string",
      enum: [
        "SUGGESTION_ACTION_TYPE_UNSPECIFIED",
        "NO_SUGGESTION_ACTION_CHANGE",
        "ACCEPT",
        "REJECT",
      ],
    },
    updateTime: { type: "string", format: "date-time" },
  },
};

const addCommentReplyResponseSchema = {
  type: "object" as const,
  properties: {
    post: postSchema,
  },
};

const insertInlineSheetsChartResponseSchema = {
  type: "object" as const,
  properties: {
    objectId: { type: "string" },
  },
};

const commentThreadSchema = {
  type: "object" as const,
  properties: {
    anchorId: { type: "string" },
    commentId: { type: "string" },
    headPost: postSchema,
    plainTextQuote: { type: "string" },
    replies: { type: "array", items: postSchema },
    status: {
      type: "string",
      enum: ["STATUS_UNSPECIFIED", "OPEN", "RESOLVED"],
    },
  },
};

const insertCommentResponseSchema = {
  type: "object" as const,
  properties: {
    commentThread: commentThreadSchema,
  },
};

const createHeaderResponseSchema = {
  type: "object" as const,
  properties: {
    headerId: { type: "string" },
  },
};

const tabPropertiesSchema = {
  type: "object" as const,
  properties: {
    iconEmoji: { type: "string" },
    index: { type: "integer" },
    nestingLevel: { type: "integer" },
    parentTabId: { type: "string" },
    tabId: { type: "string" },
    title: { type: "string" },
  },
};

const addDocumentTabResponseSchema = {
  type: "object" as const,
  properties: {
    tabProperties: tabPropertiesSchema,
  },
};

const dropdownOptionSchema = {
  type: "object" as const,
  properties: {
    displayValue: { type: "string" },
    optionId: { type: "string" },
    textStyle: textStyleSchema,
  },
};

const dropdownDefinitionPropertiesSchema = {
  type: "object" as const,
  properties: {
    options: { type: "array", items: dropdownOptionSchema },
    title: { type: "string" },
  },
};

const dropdownDefinitionPropertiesSuggestionStateSchema = {
  type: "object" as const,
  properties: {
    optionsSuggested: { type: "boolean" },
    titleSuggested: { type: "boolean" },
  },
};

const suggestedDropdownDefinitionPropertiesSchema = {
  type: "object" as const,
  properties: {
    dropdownDefinitionProperties: dropdownDefinitionPropertiesSchema,
    dropdownDefinitionPropertiesSuggestionState:
      dropdownDefinitionPropertiesSuggestionStateSchema,
  },
};

const dropdownDefinitionSchema = {
  type: "object" as const,
  properties: {
    dropdownDefinitionId: { type: "string" },
    dropdownDefinitionProperties: dropdownDefinitionPropertiesSchema,
    suggestedDeletionId: { type: "string" },
    suggestedDropdownDefinitionPropertiesChanges: {
      type: "object",
      additionalProperties: suggestedDropdownDefinitionPropertiesSchema,
    },
    suggestedInsertionId: { type: "string" },
  },
};

const createDropdownDefinitionResponseSchema = {
  type: "object" as const,
  properties: {
    dropdownDefinition: dropdownDefinitionSchema,
  },
};

const responseSchema = {
  type: "object" as const,
  properties: {
    addCommentReply: addCommentReplyResponseSchema,
    addDocumentTab: addDocumentTabResponseSchema,
    createDropdownDefinition: createDropdownDefinitionResponseSchema,
    createFooter: createFooterResponseSchema,
    createFootnote: createFootnoteResponseSchema,
    createHeader: createHeaderResponseSchema,
    createNamedRange: createNamedRangeResponseSchema,
    insertComment: insertCommentResponseSchema,
    insertDropdown: insertDropdownResponseSchema,
    insertInlineImage: insertInlineImageResponseSchema,
    insertInlineSheetsChart: insertInlineSheetsChartResponseSchema,
    replaceAllText: replaceAllTextResponseSchema,
  },
};

const suggestionResponseSchema = {
  type: "object" as const,
  properties: {
    acceptedSuggestionIds: { type: "array", items: { type: "string" } },
    createdSuggestionIds: { type: "array", items: { type: "string" } },
    deletedSuggestionIds: { type: "array", items: { type: "string" } },
    rejectedSuggestionIds: { type: "array", items: { type: "string" } },
    updatedSummarySuggestionIds: { type: "array", items: { type: "string" } },
  },
};

const tableOfContentsSchema = {
  type: "object" as const,
  properties: {
    content: { type: "array", items: { type: "object" } },
    suggestedDeletionIds: { type: "array", items: { type: "string" } },
    suggestedInsertionIds: { type: "array", items: { type: "string" } },
  },
};

const objectReferencesSchema = {
  type: "object" as const,
  properties: {
    objectIds: { type: "array", items: { type: "string" } },
  },
};

const personPropertiesSchema = {
  type: "object" as const,
  properties: {
    email: { type: "string" },
    name: { type: "string" },
  },
};

const personSchema = {
  type: "object" as const,
  properties: {
    personId: { type: "string" },
    personProperties: personPropertiesSchema,
    suggestedDeletionIds: { type: "array", items: { type: "string" } },
    suggestedInsertionIds: { type: "array", items: { type: "string" } },
    suggestedTextStyleChanges: {
      type: "object",
      additionalProperties: suggestedTextStyleSchema,
    },
    textStyle: textStyleSchema,
  },
};

const dateElementPropertiesSchema = {
  type: "object" as const,
  properties: {
    dateFormat: {
      type: "string",
      enum: [
        "DATE_FORMAT_UNSPECIFIED",
        "DATE_FORMAT_CUSTOM",
        "DATE_FORMAT_MONTH_DAY_ABBREVIATED",
        "DATE_FORMAT_MONTH_DAY_FULL",
        "DATE_FORMAT_MONTH_DAY_YEAR_ABBREVIATED",
        "DATE_FORMAT_ISO8601",
      ],
    },
    displayText: { type: "string" },
    locale: { type: "string" },
    timeFormat: {
      type: "string",
      enum: [
        "TIME_FORMAT_UNSPECIFIED",
        "TIME_FORMAT_DISABLED",
        "TIME_FORMAT_HOUR_MINUTE",
        "TIME_FORMAT_HOUR_MINUTE_TIMEZONE",
      ],
    },
    timeZoneId: { type: "string" },
    timestamp: { type: "string", format: "date-time" },
  },
};

const dateElementPropertiesSuggestionStateSchema = {
  type: "object" as const,
  properties: {
    dateFormatSuggested: { type: "boolean" },
    localeSuggested: { type: "boolean" },
    timeFormatSuggested: { type: "boolean" },
    timeZoneIdSuggested: { type: "boolean" },
    timestampSuggested: { type: "boolean" },
  },
};

const suggestedDateElementPropertiesSchema = {
  type: "object" as const,
  properties: {
    dateElementProperties: dateElementPropertiesSchema,
    dateElementPropertiesSuggestionState:
      dateElementPropertiesSuggestionStateSchema,
  },
};

const dateElementSchema = {
  type: "object" as const,
  properties: {
    dateElementProperties: dateElementPropertiesSchema,
    dateId: { type: "string" },
    suggestedDateElementPropertiesChanges: {
      type: "object",
      additionalProperties: suggestedDateElementPropertiesSchema,
    },
    suggestedDeletionIds: { type: "array", items: { type: "string" } },
    suggestedInsertionIds: { type: "array", items: { type: "string" } },
    suggestedTextStyleChanges: {
      type: "object",
      additionalProperties: suggestedTextStyleSchema,
    },
    textStyle: textStyleSchema,
  },
};

const pageBreakSchema = {
  type: "object" as const,
  properties: {
    suggestedDeletionIds: { type: "array", items: { type: "string" } },
    suggestedInsertionIds: { type: "array", items: { type: "string" } },
    suggestedTextStyleChanges: {
      type: "object",
      additionalProperties: suggestedTextStyleSchema,
    },
    textStyle: textStyleSchema,
  },
};

const autoTextSchema = {
  type: "object" as const,
  properties: {
    suggestedDeletionIds: { type: "array", items: { type: "string" } },
    suggestedInsertionIds: { type: "array", items: { type: "string" } },
    suggestedTextStyleChanges: {
      type: "object",
      additionalProperties: suggestedTextStyleSchema,
    },
    textStyle: textStyleSchema,
    type: {
      type: "string",
      enum: ["TYPE_UNSPECIFIED", "PAGE_NUMBER", "PAGE_COUNT"],
    },
  },
};

const columnBreakSchema = {
  type: "object" as const,
  properties: {
    suggestedDeletionIds: { type: "array", items: { type: "string" } },
    suggestedInsertionIds: { type: "array", items: { type: "string" } },
    suggestedTextStyleChanges: {
      type: "object",
      additionalProperties: suggestedTextStyleSchema,
    },
    textStyle: textStyleSchema,
  },
};

const richLinkPropertiesSchema = {
  type: "object" as const,
  properties: {
    mimeType: { type: "string" },
    title: { type: "string" },
    uri: { type: "string" },
  },
};

const richLinkSchema = {
  type: "object" as const,
  properties: {
    richLinkId: { type: "string" },
    richLinkProperties: richLinkPropertiesSchema,
    suggestedDeletionIds: { type: "array", items: { type: "string" } },
    suggestedInsertionIds: { type: "array", items: { type: "string" } },
    suggestedTextStyleChanges: {
      type: "object",
      additionalProperties: suggestedTextStyleSchema,
    },
    textStyle: textStyleSchema,
  },
};

const horizontalRuleSchema = {
  type: "object" as const,
  properties: {
    suggestedDeletionIds: { type: "array", items: { type: "string" } },
    suggestedInsertionIds: { type: "array", items: { type: "string" } },
    suggestedTextStyleChanges: {
      type: "object",
      additionalProperties: suggestedTextStyleSchema,
    },
    textStyle: textStyleSchema,
  },
};

const equationSchema = {
  type: "object" as const,
  properties: {
    suggestedDeletionIds: { type: "array", items: { type: "string" } },
    suggestedInsertionIds: { type: "array", items: { type: "string" } },
  },
};

const inlineObjectElementSchema = {
  type: "object" as const,
  properties: {
    inlineObjectId: { type: "string" },
    suggestedDeletionIds: { type: "array", items: { type: "string" } },
    suggestedInsertionIds: { type: "array", items: { type: "string" } },
    suggestedTextStyleChanges: {
      type: "object",
      additionalProperties: suggestedTextStyleSchema,
    },
    textStyle: textStyleSchema,
  },
};

const footnoteReferenceSchema = {
  type: "object" as const,
  properties: {
    footnoteId: { type: "string" },
    footnoteNumber: { type: "string" },
    suggestedDeletionIds: { type: "array", items: { type: "string" } },
    suggestedInsertionIds: { type: "array", items: { type: "string" } },
    suggestedTextStyleChanges: {
      type: "object",
      additionalProperties: suggestedTextStyleSchema,
    },
    textStyle: textStyleSchema,
  },
};

const textRunSchema = {
  type: "object" as const,
  properties: {
    content: { type: "string" },
    suggestedDeletionIds: { type: "array", items: { type: "string" } },
    suggestedInsertionIds: { type: "array", items: { type: "string" } },
    suggestedTextStyleChanges: {
      type: "object",
      additionalProperties: suggestedTextStyleSchema,
    },
    textStyle: textStyleSchema,
  },
};

const paragraphElementSchema = {
  type: "object" as const,
  properties: {
    autoText: autoTextSchema,
    columnBreak: columnBreakSchema,
    dateElement: dateElementSchema,
    dropdown: dropdownSchema,
    endIndex: { type: "integer" },
    equation: equationSchema,
    footnoteReference: footnoteReferenceSchema,
    horizontalRule: horizontalRuleSchema,
    inlineObjectElement: inlineObjectElementSchema,
    pageBreak: pageBreakSchema,
    person: personSchema,
    richLink: richLinkSchema,
    startIndex: { type: "integer" },
    textRun: textRunSchema,
  },
};

const bulletSchema = {
  type: "object" as const,
  properties: {
    listId: { type: "string" },
    nestingLevel: { type: "integer" },
    textStyle: textStyleSchema,
  },
};

const bulletSuggestionStateSchema = {
  type: "object" as const,
  properties: {
    listIdSuggested: { type: "boolean" },
    nestingLevelSuggested: { type: "boolean" },
    textStyleSuggestionState: textStyleSuggestionStateSchema,
  },
};

const suggestedBulletSchema = {
  type: "object" as const,
  properties: {
    bullet: bulletSchema,
    bulletSuggestionState: bulletSuggestionStateSchema,
  },
};

const paragraphBorderSchema = {
  type: "object" as const,
  properties: {
    color: optionalColorSchema,
    dashStyle: {
      type: "string",
      enum: ["DASH_STYLE_UNSPECIFIED", "SOLID", "DOT", "DASH"],
    },
    padding: dimensionSchema,
    width: dimensionSchema,
  },
};

const shadingSchema = {
  type: "object" as const,
  properties: {
    backgroundColor: optionalColorSchema,
  },
};

const tabStopSchema = {
  type: "object" as const,
  properties: {
    alignment: {
      type: "string",
      enum: ["TAB_STOP_ALIGNMENT_UNSPECIFIED", "START", "CENTER", "END"],
    },
    offset: dimensionSchema,
  },
};

const paragraphStyleSchema = {
  type: "object" as const,
  properties: {
    alignment: {
      type: "string",
      enum: ["ALIGNMENT_UNSPECIFIED", "START", "CENTER", "END", "JUSTIFIED"],
    },
    avoidWidowAndOrphan: { type: "boolean" },
    borderBetween: paragraphBorderSchema,
    borderBottom: paragraphBorderSchema,
    borderLeft: paragraphBorderSchema,
    borderRight: paragraphBorderSchema,
    borderTop: paragraphBorderSchema,
    direction: {
      type: "string",
      enum: ["CONTENT_DIRECTION_UNSPECIFIED", "LEFT_TO_RIGHT", "RIGHT_TO_LEFT"],
    },
    headingId: { type: "string" },
    indentEnd: dimensionSchema,
    indentFirstLine: dimensionSchema,
    indentStart: dimensionSchema,
    keepLinesTogether: { type: "boolean" },
    keepWithNext: { type: "boolean" },
    lineSpacing: { type: "number" },
    namedStyleType: {
      type: "string",
      enum: [
        "NAMED_STYLE_TYPE_UNSPECIFIED",
        "NORMAL_TEXT",
        "TITLE",
        "SUBTITLE",
        "HEADING_1",
        "HEADING_2",
        "HEADING_3",
        "HEADING_4",
        "HEADING_5",
        "HEADING_6",
      ],
    },
    pageBreakBefore: { type: "boolean" },
    shading: shadingSchema,
    spaceAbove: dimensionSchema,
    spaceBelow: dimensionSchema,
    spacingMode: {
      type: "string",
      enum: ["SPACING_MODE_UNSPECIFIED", "NEVER_COLLAPSE", "COLLAPSE_LISTS"],
    },
    tabStops: { type: "array", items: tabStopSchema },
  },
};

const shadingSuggestionStateSchema = {
  type: "object" as const,
  properties: {
    backgroundColorSuggested: { type: "boolean" },
  },
};

const paragraphStyleSuggestionStateSchema = {
  type: "object" as const,
  properties: {
    alignmentSuggested: { type: "boolean" },
    avoidWidowAndOrphanSuggested: { type: "boolean" },
    borderBetweenSuggested: { type: "boolean" },
    borderBottomSuggested: { type: "boolean" },
    borderLeftSuggested: { type: "boolean" },
    borderRightSuggested: { type: "boolean" },
    borderTopSuggested: { type: "boolean" },
    directionSuggested: { type: "boolean" },
    headingIdSuggested: { type: "boolean" },
    indentEndSuggested: { type: "boolean" },
    indentFirstLineSuggested: { type: "boolean" },
    indentStartSuggested: { type: "boolean" },
    keepLinesTogetherSuggested: { type: "boolean" },
    keepWithNextSuggested: { type: "boolean" },
    lineSpacingSuggested: { type: "boolean" },
    namedStyleTypeSuggested: { type: "boolean" },
    pageBreakBeforeSuggested: { type: "boolean" },
    shadingSuggestionState: shadingSuggestionStateSchema,
    spaceAboveSuggested: { type: "boolean" },
    spaceBelowSuggested: { type: "boolean" },
    spacingModeSuggested: { type: "boolean" },
  },
};

const suggestedParagraphStyleSchema = {
  type: "object" as const,
  properties: {
    paragraphStyle: paragraphStyleSchema,
    paragraphStyleSuggestionState: paragraphStyleSuggestionStateSchema,
  },
};

const paragraphSchema = {
  type: "object" as const,
  properties: {
    bullet: bulletSchema,
    elements: { type: "array", items: paragraphElementSchema },
    paragraphStyle: paragraphStyleSchema,
    positionedObjectIds: { type: "array", items: { type: "string" } },
    suggestedBulletChanges: {
      type: "object",
      additionalProperties: suggestedBulletSchema,
    },
    suggestedParagraphStyleChanges: {
      type: "object",
      additionalProperties: suggestedParagraphStyleSchema,
    },
    suggestedPositionedObjectIds: {
      type: "object",
      additionalProperties: objectReferencesSchema,
    },
  },
};

const tableColumnPropertiesSchema = {
  type: "object" as const,
  properties: {
    width: dimensionSchema,
    widthType: {
      type: "string",
      enum: ["WIDTH_TYPE_UNSPECIFIED", "EVENLY_DISTRIBUTED", "FIXED_WIDTH"],
    },
  },
};

const tableStyleSchema = {
  type: "object" as const,
  properties: {
    tableColumnProperties: {
      type: "array",
      items: tableColumnPropertiesSchema,
    },
  },
};

const tableRowStyleSchema = {
  type: "object" as const,
  properties: {
    minRowHeight: dimensionSchema,
    preventOverflow: { type: "boolean" },
    tableHeader: { type: "boolean" },
  },
};

const tableRowStyleSuggestionStateSchema = {
  type: "object" as const,
  properties: {
    minRowHeightSuggested: { type: "boolean" },
  },
};

const suggestedTableRowStyleSchema = {
  type: "object" as const,
  properties: {
    tableRowStyle: tableRowStyleSchema,
    tableRowStyleSuggestionState: tableRowStyleSuggestionStateSchema,
  },
};

const tableCellStyleSuggestionStateSchema = {
  type: "object" as const,
  properties: {
    backgroundColorSuggested: { type: "boolean" },
    borderBottomSuggested: { type: "boolean" },
    borderLeftSuggested: { type: "boolean" },
    borderRightSuggested: { type: "boolean" },
    borderTopSuggested: { type: "boolean" },
    columnSpanSuggested: { type: "boolean" },
    contentAlignmentSuggested: { type: "boolean" },
    paddingBottomSuggested: { type: "boolean" },
    paddingLeftSuggested: { type: "boolean" },
    paddingRightSuggested: { type: "boolean" },
    paddingTopSuggested: { type: "boolean" },
    rowSpanSuggested: { type: "boolean" },
  },
};

const tableCellBorderSchema = {
  type: "object" as const,
  properties: {
    color: optionalColorSchema,
    dashStyle: {
      type: "string",
      enum: ["DASH_STYLE_UNSPECIFIED", "SOLID", "DOT", "DASH"],
    },
    width: dimensionSchema,
  },
};

const tableCellStyleSchema = {
  type: "object" as const,
  properties: {
    backgroundColor: optionalColorSchema,
    borderBottom: tableCellBorderSchema,
    borderLeft: tableCellBorderSchema,
    borderRight: tableCellBorderSchema,
    borderTop: tableCellBorderSchema,
    columnSpan: { type: "integer" },
    contentAlignment: {
      type: "string",
      enum: [
        "CONTENT_ALIGNMENT_UNSPECIFIED",
        "CONTENT_ALIGNMENT_UNSUPPORTED",
        "TOP",
        "MIDDLE",
        "BOTTOM",
      ],
    },
    paddingBottom: dimensionSchema,
    paddingLeft: dimensionSchema,
    paddingRight: dimensionSchema,
    paddingTop: dimensionSchema,
    rowSpan: { type: "integer" },
  },
};

const suggestedTableCellStyleSchema = {
  type: "object" as const,
  properties: {
    tableCellStyle: tableCellStyleSchema,
    tableCellStyleSuggestionState: tableCellStyleSuggestionStateSchema,
  },
};

const tableCellSchema = {
  type: "object" as const,
  properties: {
    content: { type: "array", items: { type: "object" } },
    endIndex: { type: "integer" },
    startIndex: { type: "integer" },
    suggestedDeletionIds: { type: "array", items: { type: "string" } },
    suggestedInsertionIds: { type: "array", items: { type: "string" } },
    suggestedTableCellStyleChanges: {
      type: "object",
      additionalProperties: suggestedTableCellStyleSchema,
    },
    tableCellStyle: tableCellStyleSchema,
  },
};

const tableRowSchema = {
  type: "object" as const,
  properties: {
    endIndex: { type: "integer" },
    startIndex: { type: "integer" },
    suggestedDeletionIds: { type: "array", items: { type: "string" } },
    suggestedInsertionIds: { type: "array", items: { type: "string" } },
    suggestedTableRowStyleChanges: {
      type: "object",
      additionalProperties: suggestedTableRowStyleSchema,
    },
    tableCells: { type: "array", items: tableCellSchema },
    tableRowStyle: tableRowStyleSchema,
  },
};

const tableSchema = {
  type: "object" as const,
  properties: {
    columns: { type: "integer" },
    rows: { type: "integer" },
    suggestedDeletionIds: { type: "array", items: { type: "string" } },
    suggestedInsertionIds: { type: "array", items: { type: "string" } },
    tableRows: { type: "array", items: tableRowSchema },
    tableStyle: tableStyleSchema,
  },
};

const sectionColumnPropertiesSchema = {
  type: "object" as const,
  properties: {
    paddingEnd: dimensionSchema,
    width: dimensionSchema,
  },
};

const sectionStyleSchema = {
  type: "object" as const,
  properties: {
    columnProperties: { type: "array", items: sectionColumnPropertiesSchema },
    columnSeparatorStyle: {
      type: "string",
      enum: [
        "COLUMN_SEPARATOR_STYLE_UNSPECIFIED",
        "NONE",
        "BETWEEN_EACH_COLUMN",
      ],
    },
    contentDirection: {
      type: "string",
      enum: ["CONTENT_DIRECTION_UNSPECIFIED", "LEFT_TO_RIGHT", "RIGHT_TO_LEFT"],
    },
    defaultFooterId: { type: "string" },
    defaultHeaderId: { type: "string" },
    evenPageFooterId: { type: "string" },
    evenPageHeaderId: { type: "string" },
    firstPageFooterId: { type: "string" },
    firstPageHeaderId: { type: "string" },
    flipPageOrientation: { type: "boolean" },
    marginBottom: dimensionSchema,
    marginFooter: dimensionSchema,
    marginHeader: dimensionSchema,
    marginLeft: dimensionSchema,
    marginRight: dimensionSchema,
    marginTop: dimensionSchema,
    pageNumberStart: { type: "integer" },
    sectionType: {
      type: "string",
      enum: ["SECTION_TYPE_UNSPECIFIED", "CONTINUOUS", "NEXT_PAGE"],
    },
    useFirstPageHeaderFooter: { type: "boolean" },
  },
};

const sectionBreakSchema = {
  type: "object" as const,
  properties: {
    sectionStyle: sectionStyleSchema,
    suggestedDeletionIds: { type: "array", items: { type: "string" } },
    suggestedInsertionIds: { type: "array", items: { type: "string" } },
  },
};

const structuralElementSchema = {
  type: "object" as const,
  properties: {
    endIndex: { type: "integer" },
    paragraph: paragraphSchema,
    sectionBreak: sectionBreakSchema,
    startIndex: { type: "integer" },
    table: tableSchema,
    tableOfContents: tableOfContentsSchema,
  },
};

const headerSchema = {
  type: "object" as const,
  properties: {
    content: { type: "array", items: structuralElementSchema },
    headerId: { type: "string" },
  },
};

const positionedObjectPositioningSchema = {
  type: "object" as const,
  properties: {
    layout: {
      type: "string",
      enum: [
        "POSITIONED_OBJECT_LAYOUT_UNSPECIFIED",
        "WRAP_TEXT",
        "BREAK_LEFT",
        "BREAK_RIGHT",
        "BREAK_LEFT_RIGHT",
        "IN_FRONT_OF_TEXT",
        "BEHIND_TEXT",
      ],
    },
    leftOffset: dimensionSchema,
    topOffset: dimensionSchema,
  },
};

const sizeSchema = {
  type: "object" as const,
  properties: {
    height: dimensionSchema,
    width: dimensionSchema,
  },
};

const cropPropertiesSchema = {
  type: "object" as const,
  properties: {
    angle: { type: "number" },
    offsetBottom: { type: "number" },
    offsetLeft: { type: "number" },
    offsetRight: { type: "number" },
    offsetTop: { type: "number" },
  },
};

const imagePropertiesSchema = {
  type: "object" as const,
  properties: {
    angle: { type: "number" },
    brightness: { type: "number" },
    contentUri: { type: "string" },
    contrast: { type: "number" },
    cropProperties: cropPropertiesSchema,
    sourceUri: { type: "string" },
    transparency: { type: "number" },
  },
};

const embeddedObjectBorderSchema = {
  type: "object" as const,
  properties: {
    color: optionalColorSchema,
    dashStyle: {
      type: "string",
      enum: ["DASH_STYLE_UNSPECIFIED", "SOLID", "DOT", "DASH"],
    },
    propertyState: { type: "string", enum: ["RENDERED", "NOT_RENDERED"] },
    width: dimensionSchema,
  },
};

const sheetsChartReferenceSchema = {
  type: "object" as const,
  properties: {
    chartId: { type: "integer" },
    spreadsheetId: { type: "string" },
  },
};

const linkedContentReferenceSchema = {
  type: "object" as const,
  properties: {
    sheetsChartReference: sheetsChartReferenceSchema,
  },
};

const embeddedDrawingPropertiesSchema = {
  type: "object" as const,
  properties: {},
};

const embeddedObjectSchema = {
  type: "object" as const,
  properties: {
    description: { type: "string" },
    embeddedDrawingProperties: embeddedDrawingPropertiesSchema,
    embeddedObjectBorder: embeddedObjectBorderSchema,
    imageProperties: imagePropertiesSchema,
    linkedContentReference: linkedContentReferenceSchema,
    marginBottom: dimensionSchema,
    marginLeft: dimensionSchema,
    marginRight: dimensionSchema,
    marginTop: dimensionSchema,
    size: sizeSchema,
    title: { type: "string" },
  },
};

const positionedObjectPropertiesSchema = {
  type: "object" as const,
  properties: {
    embeddedObject: embeddedObjectSchema,
    positioning: positionedObjectPositioningSchema,
  },
};

const embeddedObjectBorderSuggestionStateSchema = {
  type: "object" as const,
  properties: {
    colorSuggested: { type: "boolean" },
    dashStyleSuggested: { type: "boolean" },
    propertyStateSuggested: { type: "boolean" },
    widthSuggested: { type: "boolean" },
  },
};

const sheetsChartReferenceSuggestionStateSchema = {
  type: "object" as const,
  properties: {
    chartIdSuggested: { type: "boolean" },
    spreadsheetIdSuggested: { type: "boolean" },
  },
};

const linkedContentReferenceSuggestionStateSchema = {
  type: "object" as const,
  properties: {
    sheetsChartReferenceSuggestionState:
      sheetsChartReferenceSuggestionStateSchema,
  },
};

const cropPropertiesSuggestionStateSchema = {
  type: "object" as const,
  properties: {
    angleSuggested: { type: "boolean" },
    offsetBottomSuggested: { type: "boolean" },
    offsetLeftSuggested: { type: "boolean" },
    offsetRightSuggested: { type: "boolean" },
    offsetTopSuggested: { type: "boolean" },
  },
};

const imagePropertiesSuggestionStateSchema = {
  type: "object" as const,
  properties: {
    angleSuggested: { type: "boolean" },
    brightnessSuggested: { type: "boolean" },
    contentUriSuggested: { type: "boolean" },
    contrastSuggested: { type: "boolean" },
    cropPropertiesSuggestionState: cropPropertiesSuggestionStateSchema,
    sourceUriSuggested: { type: "boolean" },
    transparencySuggested: { type: "boolean" },
  },
};

const embeddedDrawingPropertiesSuggestionStateSchema = {
  type: "object" as const,
  properties: {},
};

const sizeSuggestionStateSchema = {
  type: "object" as const,
  properties: {
    heightSuggested: { type: "boolean" },
    widthSuggested: { type: "boolean" },
  },
};

const embeddedObjectSuggestionStateSchema = {
  type: "object" as const,
  properties: {
    descriptionSuggested: { type: "boolean" },
    embeddedDrawingPropertiesSuggestionState:
      embeddedDrawingPropertiesSuggestionStateSchema,
    embeddedObjectBorderSuggestionState:
      embeddedObjectBorderSuggestionStateSchema,
    imagePropertiesSuggestionState: imagePropertiesSuggestionStateSchema,
    linkedContentReferenceSuggestionState:
      linkedContentReferenceSuggestionStateSchema,
    marginBottomSuggested: { type: "boolean" },
    marginLeftSuggested: { type: "boolean" },
    marginRightSuggested: { type: "boolean" },
    marginTopSuggested: { type: "boolean" },
    sizeSuggestionState: sizeSuggestionStateSchema,
    titleSuggested: { type: "boolean" },
  },
};

const positionedObjectPositioningSuggestionStateSchema = {
  type: "object" as const,
  properties: {
    layoutSuggested: { type: "boolean" },
    leftOffsetSuggested: { type: "boolean" },
    topOffsetSuggested: { type: "boolean" },
  },
};

const positionedObjectPropertiesSuggestionStateSchema = {
  type: "object" as const,
  properties: {
    embeddedObjectSuggestionState: embeddedObjectSuggestionStateSchema,
    positioningSuggestionState:
      positionedObjectPositioningSuggestionStateSchema,
  },
};

const suggestedPositionedObjectPropertiesSchema = {
  type: "object" as const,
  properties: {
    positionedObjectProperties: positionedObjectPropertiesSchema,
    positionedObjectPropertiesSuggestionState:
      positionedObjectPropertiesSuggestionStateSchema,
  },
};

const positionedObjectSchema = {
  type: "object" as const,
  properties: {
    objectId: { type: "string" },
    positionedObjectProperties: positionedObjectPropertiesSchema,
    suggestedDeletionIds: { type: "array", items: { type: "string" } },
    suggestedInsertionId: { type: "string" },
    suggestedPositionedObjectPropertiesChanges: {
      type: "object",
      additionalProperties: suggestedPositionedObjectPropertiesSchema,
    },
  },
};

const bodySchema = {
  type: "object" as const,
  properties: {
    content: { type: "array", items: structuralElementSchema },
  },
};

const backgroundSchema = {
  type: "object" as const,
  properties: {
    color: optionalColorSchema,
  },
};

const documentFormatSchema = {
  type: "object" as const,
  properties: {
    documentMode: {
      type: "string",
      enum: ["DOCUMENT_MODE_UNSPECIFIED", "PAGES", "PAGELESS"],
    },
  },
};

const documentStyleSchema = {
  type: "object" as const,
  properties: {
    background: backgroundSchema,
    defaultFooterId: { type: "string" },
    defaultHeaderId: { type: "string" },
    documentFormat: documentFormatSchema,
    evenPageFooterId: { type: "string" },
    evenPageHeaderId: { type: "string" },
    firstPageFooterId: { type: "string" },
    firstPageHeaderId: { type: "string" },
    flipPageOrientation: { type: "boolean" },
    marginBottom: dimensionSchema,
    marginFooter: dimensionSchema,
    marginHeader: dimensionSchema,
    marginLeft: dimensionSchema,
    marginRight: dimensionSchema,
    marginTop: dimensionSchema,
    pageNumberStart: { type: "integer" },
    pageSize: sizeSchema,
    useCustomHeaderFooterMargins: { type: "boolean" },
    useEvenPageHeaderFooter: { type: "boolean" },
    useFirstPageHeaderFooter: { type: "boolean" },
  },
};

const footerSchema = {
  type: "object" as const,
  properties: {
    content: { type: "array", items: structuralElementSchema },
    footerId: { type: "string" },
  },
};

const inlineObjectPropertiesSchema = {
  type: "object" as const,
  properties: {
    embeddedObject: embeddedObjectSchema,
  },
};

const inlineObjectPropertiesSuggestionStateSchema = {
  type: "object" as const,
  properties: {
    embeddedObjectSuggestionState: embeddedObjectSuggestionStateSchema,
  },
};

const suggestedInlineObjectPropertiesSchema = {
  type: "object" as const,
  properties: {
    inlineObjectProperties: inlineObjectPropertiesSchema,
    inlineObjectPropertiesSuggestionState:
      inlineObjectPropertiesSuggestionStateSchema,
  },
};

const inlineObjectSchema = {
  type: "object" as const,
  properties: {
    inlineObjectProperties: inlineObjectPropertiesSchema,
    objectId: { type: "string" },
    suggestedDeletionIds: { type: "array", items: { type: "string" } },
    suggestedInlineObjectPropertiesChanges: {
      type: "object",
      additionalProperties: suggestedInlineObjectPropertiesSchema,
    },
    suggestedInsertionId: { type: "string" },
  },
};

const namedStyleSchema = {
  type: "object" as const,
  properties: {
    namedStyleType: {
      type: "string",
      enum: [
        "NAMED_STYLE_TYPE_UNSPECIFIED",
        "NORMAL_TEXT",
        "TITLE",
        "SUBTITLE",
        "HEADING_1",
        "HEADING_2",
        "HEADING_3",
        "HEADING_4",
        "HEADING_5",
        "HEADING_6",
      ],
    },
    paragraphStyle: paragraphStyleSchema,
    textStyle: textStyleSchema,
  },
};

const namedStylesSchema = {
  type: "object" as const,
  properties: {
    styles: { type: "array", items: namedStyleSchema },
  },
};

const rangeSchema = {
  type: "object" as const,
  properties: {
    endIndex: { type: "integer" },
    segmentId: { type: "string" },
    startIndex: { type: "integer" },
    tabId: { type: "string" },
  },
};

const namedRangeSchema = {
  type: "object" as const,
  properties: {
    name: { type: "string" },
    namedRangeId: { type: "string" },
    ranges: { type: "array", items: rangeSchema },
  },
};

const namedRangesSchema = {
  type: "object" as const,
  properties: {
    name: { type: "string" },
    namedRanges: { type: "array", items: namedRangeSchema },
  },
};

const footnoteSchema = {
  type: "object" as const,
  properties: {
    content: { type: "array", items: structuralElementSchema },
    footnoteId: { type: "string" },
  },
};

const commentAnchorSchema = {
  type: "object" as const,
  properties: {
    anchorId: { type: "string" },
    ranges: { type: "array", items: rangeSchema },
  },
};

const nestingLevelSchema = {
  type: "object" as const,
  properties: {
    bulletAlignment: {
      type: "string",
      enum: ["BULLET_ALIGNMENT_UNSPECIFIED", "START", "CENTER", "END"],
    },
    glyphFormat: { type: "string" },
    glyphSymbol: { type: "string" },
    glyphType: {
      type: "string",
      enum: [
        "GLYPH_TYPE_UNSPECIFIED",
        "NONE",
        "DECIMAL",
        "ZERO_DECIMAL",
        "UPPER_ALPHA",
        "ALPHA",
        "UPPER_ROMAN",
        "ROMAN",
      ],
    },
    indentFirstLine: dimensionSchema,
    indentStart: dimensionSchema,
    startNumber: { type: "integer" },
    textStyle: textStyleSchema,
  },
};

const listPropertiesSchema = {
  type: "object" as const,
  properties: {
    nestingLevels: { type: "array", items: nestingLevelSchema },
  },
};

const nestingLevelSuggestionStateSchema = {
  type: "object" as const,
  properties: {
    bulletAlignmentSuggested: { type: "boolean" },
    glyphFormatSuggested: { type: "boolean" },
    glyphSymbolSuggested: { type: "boolean" },
    glyphTypeSuggested: { type: "boolean" },
    indentFirstLineSuggested: { type: "boolean" },
    indentStartSuggested: { type: "boolean" },
    startNumberSuggested: { type: "boolean" },
    textStyleSuggestionState: textStyleSuggestionStateSchema,
  },
};

const listPropertiesSuggestionStateSchema = {
  type: "object" as const,
  properties: {
    nestingLevelsSuggestionStates: {
      type: "array",
      items: nestingLevelSuggestionStateSchema,
    },
  },
};

const suggestedListPropertiesSchema = {
  type: "object" as const,
  properties: {
    listProperties: listPropertiesSchema,
    listPropertiesSuggestionState: listPropertiesSuggestionStateSchema,
  },
};

const listSchema = {
  type: "object" as const,
  properties: {
    listProperties: listPropertiesSchema,
    suggestedDeletionIds: { type: "array", items: { type: "string" } },
    suggestedInsertionId: { type: "string" },
    suggestedListPropertiesChanges: {
      type: "object",
      additionalProperties: suggestedListPropertiesSchema,
    },
  },
};

const backgroundSuggestionStateSchema = {
  type: "object" as const,
  properties: {
    backgroundColorSuggested: { type: "boolean" },
  },
};

const documentStyleSuggestionStateSchema = {
  type: "object" as const,
  properties: {
    backgroundSuggestionState: backgroundSuggestionStateSchema,
    defaultFooterIdSuggested: { type: "boolean" },
    defaultHeaderIdSuggested: { type: "boolean" },
    evenPageFooterIdSuggested: { type: "boolean" },
    evenPageHeaderIdSuggested: { type: "boolean" },
    firstPageFooterIdSuggested: { type: "boolean" },
    firstPageHeaderIdSuggested: { type: "boolean" },
    flipPageOrientationSuggested: { type: "boolean" },
    marginBottomSuggested: { type: "boolean" },
    marginFooterSuggested: { type: "boolean" },
    marginHeaderSuggested: { type: "boolean" },
    marginLeftSuggested: { type: "boolean" },
    marginRightSuggested: { type: "boolean" },
    marginTopSuggested: { type: "boolean" },
    pageNumberStartSuggested: { type: "boolean" },
    pageSizeSuggestionState: sizeSuggestionStateSchema,
    useCustomHeaderFooterMarginsSuggested: { type: "boolean" },
    useEvenPageHeaderFooterSuggested: { type: "boolean" },
    useFirstPageHeaderFooterSuggested: { type: "boolean" },
  },
};

const suggestedDocumentStyleSchema = {
  type: "object" as const,
  properties: {
    documentStyle: documentStyleSchema,
    documentStyleSuggestionState: documentStyleSuggestionStateSchema,
  },
};

const namedStyleSuggestionStateSchema = {
  type: "object" as const,
  properties: {
    namedStyleType: {
      type: "string",
      enum: [
        "NAMED_STYLE_TYPE_UNSPECIFIED",
        "NORMAL_TEXT",
        "TITLE",
        "SUBTITLE",
        "HEADING_1",
        "HEADING_2",
        "HEADING_3",
        "HEADING_4",
        "HEADING_5",
        "HEADING_6",
      ],
    },
    paragraphStyleSuggestionState: paragraphStyleSuggestionStateSchema,
    textStyleSuggestionState: textStyleSuggestionStateSchema,
  },
};

const namedStylesSuggestionStateSchema = {
  type: "object" as const,
  properties: {
    stylesSuggestionStates: {
      type: "array",
      items: namedStyleSuggestionStateSchema,
    },
  },
};

const suggestedNamedStylesSchema = {
  type: "object" as const,
  properties: {
    namedStyles: namedStylesSchema,
    namedStylesSuggestionState: namedStylesSuggestionStateSchema,
  },
};

const documentTabSchema = {
  type: "object" as const,
  properties: {
    body: bodySchema,
    commentAnchors: {
      type: "object",
      additionalProperties: commentAnchorSchema,
    },
    documentStyle: documentStyleSchema,
    dropdownDefinitions: {
      type: "object",
      additionalProperties: dropdownDefinitionSchema,
    },
    footers: { type: "object", additionalProperties: footerSchema },
    footnotes: { type: "object", additionalProperties: footnoteSchema },
    headers: { type: "object", additionalProperties: headerSchema },
    inlineObjects: { type: "object", additionalProperties: inlineObjectSchema },
    lists: { type: "object", additionalProperties: listSchema },
    namedRanges: { type: "object", additionalProperties: namedRangesSchema },
    namedStyles: namedStylesSchema,
    positionedObjects: {
      type: "object",
      additionalProperties: positionedObjectSchema,
    },
    suggestedDocumentStyleChanges: {
      type: "object",
      additionalProperties: suggestedDocumentStyleSchema,
    },
    suggestedNamedStylesChanges: {
      type: "object",
      additionalProperties: suggestedNamedStylesSchema,
    },
  },
};

const tabSchema = {
  type: "object" as const,
  properties: {
    childTabs: { type: "array", items: { type: "object" } },
    documentTab: documentTabSchema,
    tabProperties: tabPropertiesSchema,
  },
};

const suggestionThreadSchema = {
  type: "object" as const,
  properties: {
    headPost: postSchema,
    replies: { type: "array", items: postSchema },
    status: {
      type: "string",
      enum: ["STATUS_UNSPECIFIED", "OPEN", "ACCEPTED", "REJECTED"],
    },
    suggestionId: { type: "string" },
    summaryHtml: { type: "string" },
    summaryText: { type: "string" },
  },
};

const documentSchema = {
  type: "object" as const,
  properties: {
    body: bodySchema,
    comments: { type: "array", items: commentThreadSchema },
    commentsViewMode: {
      type: "string",
      enum: [
        "COMMENTS_VIEW_MODE_UNSPECIFIED",
        "COMMENTS_VIEW_MODE_DEFAULT_FOR_CURRENT_ACCESS",
        "COMMENTS_VIEW_MODE_OMITTED",
        "COMMENTS_VIEW_MODE_INCLUDED",
      ],
    },
    documentId: { type: "string" },
    documentStyle: documentStyleSchema,
    footers: { type: "object", additionalProperties: footerSchema },
    footnotes: { type: "object", additionalProperties: footnoteSchema },
    headers: { type: "object", additionalProperties: headerSchema },
    inlineObjects: { type: "object", additionalProperties: inlineObjectSchema },
    lists: { type: "object", additionalProperties: listSchema },
    namedRanges: { type: "object", additionalProperties: namedRangesSchema },
    namedStyles: namedStylesSchema,
    positionedObjects: {
      type: "object",
      additionalProperties: positionedObjectSchema,
    },
    revisionId: { type: "string" },
    suggestedDocumentStyleChanges: {
      type: "object",
      additionalProperties: suggestedDocumentStyleSchema,
    },
    suggestedNamedStylesChanges: {
      type: "object",
      additionalProperties: suggestedNamedStylesSchema,
    },
    suggestions: { type: "array", items: suggestionThreadSchema },
    suggestionsViewMode: {
      type: "string",
      enum: [
        "DEFAULT_FOR_CURRENT_ACCESS",
        "SUGGESTIONS_INLINE",
        "PREVIEW_SUGGESTIONS_ACCEPTED",
        "PREVIEW_WITHOUT_SUGGESTIONS",
      ],
    },
    tabs: { type: "array", items: tabSchema },
    title: { type: "string" },
  },
};

export const documentOutputSchema = documentSchema;

export const batchUpdateDocumentsOutputSchema = {
  type: "object" as const,
  properties: {
    commentUpdateState: {
      type: "string",
      enum: [
        "COMMENT_UPDATE_STATE_UNSPECIFIED",
        "NO_UPDATES_REQUESTED",
        "ALL_SAVED",
        "ALL_FAILED_UNKNOWN_REASON",
      ],
    },
    documentId: { type: "string" },
    replies: { type: "array", items: responseSchema },
    suggestionResponses: { type: "array", items: suggestionResponseSchema },
    writeControl: writeControlSchema,
  },
};
