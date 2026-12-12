import XCTest
import SwiftTreeSitter
import TreeSitterMif

final class TreeSitterMifTests: XCTestCase {
    func testCanLoadGrammar() throws {
        let parser = Parser()
        let language = Language(language: tree_sitter_mif())
        XCTAssertNoThrow(try parser.setLanguage(language),
                         "Error loading MIF grammar")
    }
}
