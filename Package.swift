// swift-tools-version:5.9
import PackageDescription

let package = Package(
    name: "MortalMyth",
    platforms: [
        .iOS(.v14)
    ],
    products: [
        .library(
            name: "MortalMyth",
            targets: ["MortalMyth"]
        )
    ],
    dependencies: [],
    targets: [
        .target(
            name: "MortalMyth",
            dependencies: [],
            path: "Sources"
        )
    ]
)
