/**
 * New Apex and SOQL syntax: multiline strings, string templates, `FORMULA()`,
 * `WITH Name(key = value)`, and `SET OPTIONS`.
 *
 * These samples come from the tests of prettier-plugin-apex.
 * Copyright (c) 2018 Dang Mai. MIT License: see newsyntax2026.LICENSE.txt.
 * @see https://github.com/dangmai/prettier-plugin-apex
 */
public class NewSyntax2026 {
	void basicPoem() {
		String myPoem = '''
			 Multiline strings are here, hooray!
			 You can start using them today.
			 Triple quote, then start a new line,
			 For example this will work fine,
			 Poetry is not my forte!''';
	}

	void escapesAndEmbeddedQuotes() {
		String withEscapes = '''
			line one\nstill line one (literal backslash-n)
			tab\there
			backslash: \\
		''';
		String withEmbeddedQuotes = '''
			It's a beautiful day
			She said ''hi'' and waved
		''';
	}

	void stringTemplate() {
		String message = '''
			Hello ${firstName},
			Your order was dispatched on ${dispatchDate}
		'''.template(new Map<String, Object>{
			'firstName' => 'Paul',
			'dispatchDate' => Date.today()
		});
	}

	void stringsWithComments() {
		// leading line comment
		String a = '''
			content with a // not-a-comment inside
		'''; // trailing line comment
		String b = /* block before */ '''
			more content
		''';
	}

	void formulaWithFieldReferences() {
		Opportunity[] opps = [
			SELECT Id, Name
			FROM Opportunity
			WHERE FORMULA('Amount - Discount__c') > 1000
			AND FORMULA('Account.AnnualRevenue / 12') >= 10000
		];
	}

	void formulaComparedToBindVariable() {
		Decimal threshold = 500;
		Opportunity[] opps = [
			SELECT Id
			FROM Opportunity
			WHERE FORMULA('Amount * 0.1') > :threshold
		];
	}

	void withKeyValues() {
		Account[] mixed = [SELECT Id FROM Account WITH Foo(bar = 1, baz = 'qux', flag = true)];
		Account[] tupleThenOrder = [SELECT Id FROM Account WITH Foo(bar = 1) ORDER BY Name LIMIT 10];
		Account[] tupleThenIdentifier = [SELECT Id FROM Account WITH Foo(bar = 1) WITH USER_MODE];
	}

	void setOptions() {
		Account[] setOptions = [SELECT Id FROM Account SET OPTIONS :queryOptions];
		Account[] setOptionsWithOtherClauses = [
			SELECT Id FROM Account WHERE Name = 'Acme' LIMIT 10 set options :optionsByName.get('key') FOR UPDATE
		];
		Account[] setOptionsAllParams = [
			SELECT Id
			FROM Account
			WHERE Name = ''
			LIMIT 1
			SET OPTIONS :Database.QueryOptions.builder()
				.withDataspace('default')
				.withHonorEmptyStrings(true)
				.withExplicitNamespace(true)
				.build()
		];
	}

	void queriesWithComments() {
		List<List<SObject>> commentsEverywhere = [
			// header
			FIND 'Acme' // trailing on FIND
			IN ALL FIELDS // trailing on IN clause
			RETURNING Account(Name)
			WITH USER_MODE // trailing on mode
		];
		List<List<SObject>> r = [
			FIND 'Acme'
			RETURNING Account(
				Name // trailing comment
			)
		];
	}
}
