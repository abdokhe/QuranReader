import TajweedTag from "./tajweedTag";

enum Ahqam {
    WASL,
    SILENT,
    LAAM_SHAMSIYAH,
    MADDA_NORMAL,
    MADDA_PERMISSIBLE,
    MADDA_NECESSARY,
    QALAQAH,
    MADDA_OBLIGATORY,
    IKHAFA_SHAFAWI,
    IDGHAM_SHAFAWI,
    IQLAB,
    IDGHAM_GHUNNAH,
    IDGHAM_NO_GHUNNAH,
    IDGHAM_MUTAJANISAYN,
    IDGHAM_MUTAQARIBAYN,
    GHUNNAH,
    IKHAFA,
}

interface Huqm {
  identifier: string,
  type: string,
  description: string,
  default_css_class: string,
  html_color: string
}

export class TajweedParser {
    private huqms: Huqm[];

    constructor() {
        // meta Data
        this.huqms = [
            { // Silent
                'identifier': '[h',
                'type': 'hamza-wasl',
                'description': 'Hamzat ul Wasl',
                'default_css_class': 'ham_wasl',
                'html_color': '#AAAAAA'
            },
            { // Lam Shamsiyyah
                    'identifier': '[s',
                    'type': 'silent',
                    'description': 'Silent',
                    'default_css_class': 'slnt',
                    'html_color': '#AAAAAA'
            },
            { // Normal Prolongation: 2 Vowels
                    'identifier': '[l',
                    'type': 'laam-shamsiyah',
                    'description': 'Lam Shamsiyyah',
                    'default_css_class': 'slnt',
                    'html_color': '#AAAAAA'
            },
            { // Permissible Prolongation: 2, 4, 6 Vowels
                    'identifier': '[n',
                    'type': 'madda-normal',
                    'description': 'Normal Prolongation: 2 Vowels',
                    'default_css_class': 'madda_normal',
                    'html_color': '#537FFF'
            },
            { // Necessary Prolongation: 6 Vowels
                    'identifier': '[p',
                    'type': 'madda-permissible',
                    'description': 'Permissible Prolongation: 2, 4, 6 Vowels',
                    'default_css_class': 'madda_permissible',
                    'html_color': '#4050FF'
            },
            { // Qalaqah
                    'identifier': '[m',
                    'type': 'madda-necesssary',
                    'description': 'Necessary Prolongation: 6 Vowels',
                    'default_css_class': 'madda_necessary',
                    'html_color': '#000EBC'
            },
            { // Obligatory Prolongation: 4-5 Vowels
                    'identifier': '[q',
                    'type': 'qalaqah',
                    'description': 'Qalaqah',
                    'default_css_class': 'qlq',
                    'html_color': '#DD0008'
            },
            { // Ikhafa\' Shafawi - With Meem
                    'identifier': '[o',
                    'type': 'madda-obligatory',
                    'description': 'Obligatory Prolongation: 4-5 Vowels',
                    'default_css_class': 'madda_pbligatory',
                    'html_color': '#2144C1'
            },
            { // Ikhafa\'
                    'identifier': '[c',
                    'type': 'ikhafa-shafawi',
                    'description': 'Ikhafa\' Shafawi - With Meem',
                    'default_css_class': 'ikhf_shfw',
                    'html_color': '#D500B7'
            },
            { // Idgham Shafawi - With Meem
                    'identifier': '[f',
                    'type': 'ikhafa',
                    'description': 'Ikhafa\'',
                    'default_css_class': 'ikhf',
                    'html_color': '#9400A8'
            },
            { // Iqlab
                    'identifier': '[w',
                    'type': 'idgham-shafawi',
                    'description': 'Idgham Shafawi - With Meem',
                    'default_css_class': 'idghm_shfw',
                    'html_color': '#58B800'
            },
            { // Idgham - With Ghunnah
                    'identifier': '[i',
                    'type': 'iqlab',
                    'description': 'Iqlab',
                    'default_css_class': 'iqlb',
                    'html_color': '#26BFFD'
            },
            { // Idgham - Without Ghunnah
                    'identifier': '[a',
                    'type': 'idgham-with-ghunnah',
                    'description': 'Idgham - With Ghunnah',
                    'default_css_class': 'idgh_ghn',
                    'html_color': '#169777'
            },
            { // Idgham - Mutajanisayn
                    'identifier': '[u',
                    'type': 'idgham-without-ghunnah',
                    'description': 'Idgham - Without Ghunnah',
                    'default_css_class': 'idgh_w_ghn',
                    'html_color': '#169200'
            },
            { // Idgham - Mutaqaribayn
                    'identifier': '[d',
                    'type': 'idgham-mutajanisayn',
                    'description': 'Idgham - Mutajanisayn',
                    'default_css_class': 'idgh_mus',
                    'html_color': '#A1A1A1'
            },
            { // Ghunnah: 2 Vowels
                    'identifier': '[b',
                    'type': 'idgham-mutaqaribayn',
                    'description': 'Idgham - Mutaqaribayn',
                    'default_css_class': 'idgh_mus',
                    'html_color': '#A1A1A1'
            },
            { // Hamzat ul Wasl
                    'identifier': '[g',
                    'type': 'ghunnah',
                    'description': 'Ghunnah: 2 Vowels',
                    'default_css_class': 'ghn',
                    'html_color': '#FF7E1E'
            },
        
        ];
    }

    public parse(text: string) {
        const parsedText: any[] = [text];
        this.huqms.forEach((huqm) => {
                parsedText.forEach((item) => {
                        if (typeof item === "string") {
                                const identifier_length = huqm.identifier.length;
                                
                                const rules_indices = getIndicesOf(huqm.identifier, item, false);
                                rules_indices.forEach((rule_index) => {
                                        const splitted_at_index = split(item, rule_index);

                                        const sp2 = split(splitted_at_index[1], identifier_length);
                                        
                                        console.log(sp2);

                                        // parsedText.push(sp2[1]);
                                })
                        }
                })
                //   $text = str_replace(
                        //         $meta['identifier'],
                        //         '<tajweed class="' . $meta['default_css_class']. '" data-type="' . $meta['type'] . '" data-description="' .$meta['description'] . '" data-tajweed="',
                        //         $text);
        })

        return parsedText;
    }
}

function getIndicesOf(searchStr: string, str: string, caseSensitive: boolean) {
  var searchStrLen = searchStr.length;
  if (searchStrLen === 0) {
      return [];
  }
  var startIndex = 0, index, indices = [];
  if (!caseSensitive) {
      str = str.toLowerCase();
      searchStr = searchStr.toLowerCase();
  }
  while ((index = str.indexOf(searchStr, startIndex)) > -1) {
      indices.push(index);
      startIndex = index + searchStrLen;
  }
  return indices;
}

function split(str: string, index: number) {
   const result = [str.slice(0, index), str.slice(index)];
  
   return result;
}
      