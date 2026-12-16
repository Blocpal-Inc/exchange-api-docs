import type { Endpoint } from './endpoint.ts';

/**
 * The request beside each endpoint, in the languages the pages offer, made
 * from one request: its method, its address with the query string, and its
 * headers. The exchange takes every parameter in the query string, so no
 * request has a JSON body. Values to fill in show as `<name>`.
 */

export interface RequestShape {
  method: string;
  url: string;
  headers: [string, string][];
}

export const LANGUAGES = [
  { id: 'curl', label: 'cURL', grammar: 'bash' },
  { id: 'python', label: 'Python', grammar: 'python' },
  { id: 'javascript', label: 'JavaScript', grammar: 'javascript' },
  { id: 'php', label: 'PHP', grammar: 'php' },
  { id: 'go', label: 'Go', grammar: 'go' },
  { id: 'java', label: 'Java', grammar: 'java' },
  { id: 'ruby', label: 'Ruby', grammar: 'ruby' },
] as const;

export type LanguageId = (typeof LANGUAGES)[number]['id'];

const placeholder = (name: string) => `<${name}>`;

/** The example request: the call's required parameters, then a signed call's time and signature, which goes last. */
export function exampleRequest(e: Endpoint): RequestShape {
  const query = [
    ...e.query.filter((f) => f.required).map((f) => f.name),
    ...(e.signed ? ['timestamp', 'signature'] : []),
  ].map((name) => `${encodeURIComponent(name)}=${placeholder(name)}`);
  return {
    method: e.op.method,
    url: `${e.server}${e.op.path}${query.length ? `?${query.join('&')}` : ''}`,
    headers: e.auth.filter((f) => f.location === 'header').map((f) => [f.name, '<api-key>']),
  };
}

const dq = (s: string) => JSON.stringify(s);
const sq = (s: string) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;

export function snippet(lang: LanguageId, r: RequestShape): string {
  const method = r.method.toUpperCase();
  const has = r.headers.length > 0;
  switch (lang) {
    case 'curl':
      return [`curl --request ${method}`, `  --url '${r.url}'`, ...r.headers.map(([k, v]) => `  --header '${k}: ${v}'`)].join(' \\\n');
    case 'python':
      return [
        'import requests',
        '',
        `url = ${dq(r.url)}`,
        ...(has ? [`headers = {${r.headers.map(([k, v]) => `${dq(k)}: ${dq(v)}`).join(', ')}}`] : []),
        '',
        `response = requests.${method.toLowerCase()}(url${has ? ', headers=headers' : ''})`,
        '',
        'print(response.text)',
      ].join('\n');
    case 'javascript': {
      const opts = [`  method: ${sq(method)}`, ...(has ? [`  headers: { ${r.headers.map(([k, v]) => `${sq(k)}: ${sq(v)}`).join(', ')} }`] : [])];
      return [
        `const options = {\n${opts.join(',\n')}\n};`,
        '',
        `fetch(${sq(r.url)}, options)`,
        '  .then(res => res.json())',
        '  .then(res => console.log(res))',
        '  .catch(err => console.error(err));',
      ].join('\n');
    }
    case 'php': {
      const opts = [
        `  CURLOPT_URL => ${dq(r.url)}`,
        '  CURLOPT_RETURNTRANSFER => true',
        `  CURLOPT_CUSTOMREQUEST => ${dq(method)}`,
        ...(has ? [`  CURLOPT_HTTPHEADER => [\n${r.headers.map(([k, v]) => `    ${dq(`${k}: ${v}`)}`).join(',\n')}\n  ]`] : []),
      ];
      return [
        '<?php',
        '',
        '$curl = curl_init();',
        '',
        `curl_setopt_array($curl, [\n${opts.join(',\n')},\n]);`,
        '',
        '$response = curl_exec($curl);',
        '$err = curl_error($curl);',
        '',
        'curl_close($curl);',
        '',
        'if ($err) {',
        '  echo "cURL Error #:" . $err;',
        '} else {',
        '  echo $response;',
        '}',
      ].join('\n');
    }
    case 'go':
      return [
        'package main',
        '',
        'import (\n\t"fmt"\n\t"io"\n\t"net/http"\n)',
        '',
        'func main() {',
        `\turl := ${dq(r.url)}`,
        '',
        `\treq, _ := http.NewRequest(${dq(method)}, url, nil)`,
        ...r.headers.map(([k, v]) => `\treq.Header.Add(${dq(k)}, ${dq(v)})`),
        '',
        '\tres, _ := http.DefaultClient.Do(req)',
        '\tdefer res.Body.Close()',
        '\tbody, _ := io.ReadAll(res.Body)',
        '',
        '\tfmt.Println(string(body))',
        '}',
      ].join('\n');
    case 'java':
      return [
        `HttpResponse<String> response = Unirest.${method.toLowerCase()}(${dq(r.url)})`,
        ...r.headers.map(([k, v]) => `  .header(${dq(k)}, ${dq(v)})`),
        '  .asString();',
      ].join('\n');
    case 'ruby': {
      const cls = method.charAt(0) + method.slice(1).toLowerCase();
      return [
        "require 'uri'",
        "require 'net/http'",
        '',
        `url = URI(${dq(r.url)})`,
        '',
        'http = Net::HTTP.new(url.host, url.port)',
        'http.use_ssl = true',
        '',
        `request = Net::HTTP::${cls}.new(url)`,
        ...r.headers.map(([k, v]) => `request[${dq(k)}] = ${sq(v)}`),
        '',
        'response = http.request(request)',
        'puts response.read_body',
      ].join('\n');
    }
  }
}
