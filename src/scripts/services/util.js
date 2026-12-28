import Color from 'color';
import { decode, encode } from 'he';
import { marked } from 'marked';

/** Class for utility functions */
export default class Util {
  /**
   * Extend an array just like JQuery's extend.
   * @returns {object} Merged objects.
   */
  static extend() {
    for (let i = 1; i < arguments.length; i++) {
      for (let key in arguments[i]) {
        if (Object.prototype.hasOwnProperty.call(arguments[i], key)) {
          if (
            typeof arguments[0][key] === 'object' &&
            typeof arguments[i][key] === 'object'
          ) {
            this.extend(arguments[0][key], arguments[i][key]);
          }
          else {
            arguments[0][key] = arguments[i][key];
          }
        }
      }
    }
    return arguments[0];
  }

  /**
   * Capitalize text.
   * @param {string} text Text to be capitalized.
   * @returns {string} Capitalized text.
   */
  static capitalize(text = '') {
    return `${(text[0] ?? '').toUpperCase()}${text.slice(1)}`;
  }

  /**
   * Encode text to be printable as HTML.
   * @param {string} text Text.
   * @returns {string} Text encoded for HTML display.
   */
  static encodeForHTML(text) {
    return encode(text);
  }

  static getRGBColorCode(value) {
    let color;

    try {
      color = Color(value);
    }
    catch (error) {
      return false;
    }

    const [red, green, blue] = color.rgb().array();
    return `rgb(${red}, ${green}, ${blue})`;
  }

  /**
   * Find widget instance (in H5P.Group).
   * @param {H5P.Group} parent Parent element.
   * @param {string} instanceFieldName Name of field to look up instance for.
   * @returns {object|boolean} Instance or false.
   */
  static findWidgetInstance(parent = {}, instanceFieldName = '') {
    if (!Array.isArray(parent.children)) {
      return false;
    }

    if (!Array.isArray(parent.field?.fields)) {
      return false;
    }

    const instanceIndex = parent.field.fields.findIndex(
      (child) => child.name === instanceFieldName,
    );

    return (instanceIndex !== -1) ? parent.children[instanceIndex] : false;
  }

  /**
   * Convert markdown to html.
   * @param {string} markdown Markdown text.
   * @param {object} [options] Options.
   * @param {boolean} [options.separateWithBR] True separate parapgraphs with breaks.
   * @returns {string} HTML text.
   */
  static markdownToHTML(markdown, options = {}) {
    let html = marked.parse(markdown);

    if (options.separateWithBR) {
      html = html
        .replace(/<\/p>(\n)?<p>/g, '\n\n')
        .replace(/<(\/)?p>/g, '')
        .replace(/\n/g, '<br />');
    }

    return html;
  }

  /**
   * Decode HTML entities and strip HTML tags until none are left, so the result is safe as text and as HTML.
   * @param {string} input Text, may contain HTML and HTML entities.
   * @returns {string} Plain text.
   */
  static toPlainText(input) {
    if (typeof input !== 'string') {
      return '';
    }

    // Template content is inert, so no scripts or event handlers will run while parsing
    const template = document.createElement('template');

    let text = input;
    let previousText;
    do {
      previousText = text;
      template.innerHTML = previousText;
      text = template.content.textContent;
    } while (text !== previousText);

    return text;
  }
}
