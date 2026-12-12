export default grammar({
    name: 'mif',

    extras: $ => [
        /\s/,
        $.comment,
    ],

    rules: {
        source_file: $ => seq(
            repeat($.header_assignment),
            $.content_block
        ),

        header_assignment: $ => seq(
            field('key', choice('DEPTH', 'WIDTH', 'ADDRESS_RADIX', 'DATA_RADIX')),
            '=',
            field('value', choice($.number, $.radix)),
            ';'
        ),

        radix: $ => choice('BIN', 'DEC', 'HEX', 'OCT', 'UNS'),

        content_block: $ => seq(
            'CONTENT',
            'BEGIN',
            repeat($.memory_entry),
            'END',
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

