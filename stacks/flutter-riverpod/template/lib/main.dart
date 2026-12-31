import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import 'core/router/app_router.dart';
import 'core/theme/app_themes.dart';
import 'core/theme/theme_provider.dart';

void main() {
  runApp(const ProviderScope(child: {{ project_name | pascal }}App()));
}

class {{ project_name | pascal }}App extends ConsumerWidget {
  const {{ project_name | pascal }}App({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final router = ref.watch(routerProvider);
    final themeMode = ref.watch(themeProvider);

    return MaterialApp.router(
      title: '{{ project_name }}',
      debugShowCheckedModeBanner: false,
      themeMode: themeMode,
      theme: AppTheme.light,
      darkTheme: AppTheme.dark,
      routerConfig: router,
    );
  }
}
