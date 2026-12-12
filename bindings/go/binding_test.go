package tree_sitter_mif_test

import (
	"testing"

	tree_sitter "github.com/tree-sitter/go-tree-sitter"
	tree_sitter_mif "github.com/jpt13653903/tree-sitter-mif/bindings/go"
)

func TestCanLoadGrammar(t *testing.T) {
	language := tree_sitter.NewLanguage(tree_sitter_mif.Language())
	if language == nil {
		t.Errorf("Error loading MIF grammar")
	}
}
