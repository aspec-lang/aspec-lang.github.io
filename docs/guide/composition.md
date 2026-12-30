# Composition across domains

Teams can link their data without importing each other's contracts. They only share **entity names**.

Add `@aspec-lang/composition-traits` to `dependencies`.

```aspec
$edition: "2026"
namespace shop.catalog

use aspec.composition#lookup
use aspec.composition#extensible
use aspec.composition#referencesEntity
use aspec.composition#expandable

@entity(name: "catalog.product")
@extensible
structure Product {
    @required
    @identifier
    id: String

    @extensible
    query: Document
}

@lookup("catalog.product")
operation BatchGetProducts {
    input := {
        @required
        ids: StringList
    }
    output := {
        @required
        items: StringList
    }
}

structure OrderLine {
    @referencesEntity("catalog.product")
    @expandable
    productId: String
}
```

Another team adds optional fields to the product:

```aspec
$edition: "2026"
namespace shop.reviews

use aspec.composition#enriches

structure ReviewFields {
    rating: Double
}

@enriches("catalog.product")
structure ProductReviews {
    @required
    @identifier
    productId: String

    query: ReviewFields
}
```
