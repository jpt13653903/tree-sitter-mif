function ci(keyword) {
    const pattern = keyword
        .split('')
        .map(c => /[a-z]/i.test(c) ? `[${c.toLowerCase()}${c.toUpperCase()}]` : c)
        .join('');
    return alias(new RegExp(pattern), keyword);
}

export default grammar({
    name: 'mif',

    extras: $ => [
        /\s/,
        $.comment,
    ],

    rules: {
        source_file: $ => seq(
            repeat($.header_assignment),
            optional($.content_block)
        ),

        header_assignment: $ => seq(
            field('key', choice(ci('DEPTH'), ci('WIDTH'), ci('ADDRESS_RADIX'), ci('DATA_RADIX'))),
            '=',
            field('value', choice($.number, $.radix)),
            ';'
        ),

        radix: $ => choice(ci('BIN'), ci('DEC'), ci('HEX'), ci('OCT'), ci('UNS')),

        content_block: $ => seq(
            ci('CONTENT'),
            ci('BEGIN'),
            repeat($.memory_entry),
            ci('END'),
            ';'
        ),

        memory_entry: $ => seq(
            field('address', choice($.address, $.address_range)),
            ':',
            field('data', repeat1($.data_value)),
            ';'
        ),

        address_range: $ => seq(
            '[',
            field('start', $.address),
            '..',
            field('end', $.address),
            ']'
        ),

        address: $ => /[0-9A-Fa-f]+/,
        data_value: $ => /-?[0-9A-Fa-f]+/,
        number: $ => /\d+/,

        comment: $ => token(choice(
            seq('--', /.*/),
            seq('%', /[^%]*/, '%')
        ))
    }
});

