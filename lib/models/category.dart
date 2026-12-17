class LabCategory {
  final String id;
  final String name;
  final String code;
  final String description;
  final String iconName;
  final int instrumentCount;
  final List<String> subTechnologies;
  final bool isAvailableInPrototype;

  LabCategory({
    required this.id,
    required this.name,
    required this.code,
    required this.description,
    required this.iconName,
    required this.instrumentCount,
    required this.subTechnologies,
    required this.isAvailableInPrototype,
  });

  factory LabCategory.fromJson(Map<String, dynamic> json) {
    return LabCategory(
      id: json['id'] as String,
      name: json['name'] as String,
      code: json['code'] as String,
      description: json['description'] as String,
      iconName: json['iconName'] as String,
      instrumentCount: json['instrumentCount'] as int? ?? 0,
      subTechnologies: List<String>.from(json['subTechnologies'] ?? []),
      isAvailableInPrototype: json['isAvailableInPrototype'] as bool? ?? false,
    );
  }
}
